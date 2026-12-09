// "Ask Copilot about this view": a command-bar button on the sales invoice views (Overdue invoices).
// Xrm.Copilot is a global client API, so it works from a view as well as from a form: the button reads the
// selected rows and sends the Collections agent a prompt that names them (the agent doesn't receive the app's
// updateContext payload, so the prompt carries the selection). Writes nothing.
var PpnCollections = window.PpnCollections || {};

PpnCollections.DEFAULT_AGENT_ENV_VAR = "ppn_M365CopilotDefaultAgent_collectionsworkspace";
PpnCollections.MAX_SELECTED = 20;

PpnCollections.alert = function (text) {
  return Xrm.Navigation.openAlertDialog({ text: text });
};

/** The app's default agent id (T_….declarativeAgent), so the prompt goes to Collections even if the pane moved on. */
PpnCollections.defaultAgentId = async function () {
  try {
    var res = await Xrm.WebApi.retrieveMultipleRecords(
      "environmentvariablevalue",
      "?$select=value&$filter=schemaname eq '" + PpnCollections.DEFAULT_AGENT_ENV_VAR + "'"
    );
    return res.entities.length ? res.entities[0].value : undefined;
  } catch (e) {
    return undefined; // no read access: the pane's current agent gets the prompt
  }
};

/** Views whose meaning the agent's tools reproduce exactly: a short prompt names the view instead of its rows. */
PpnCollections.KNOWN_VIEWS = { "Overdue invoices": true };

/** The grid's current view (name and FetchXML filter), when the control exposes them. */
PpnCollections.currentView = function (gridControl) {
  var view = {};
  try { view.name = gridControl.getViewSelector().getCurrentView().name; } catch (e) { /* no view selector */ }
  try { view.fetchXml = gridControl.getFetchXml(); } catch (e) { /* not a grid */ }
  return view;
};

/** Called by the command with SelectedControl and SelectedControlSelectedItemIds. */
PpnCollections.askAboutSelected = async function (selectedControl, selectedIds) {
  var copilot = Xrm.Copilot;
  if (!copilot || !(await copilot.isM365CopilotEnabled())) {
    return PpnCollections.alert("Microsoft 365 Copilot isn't available in this app.");
  }
  var view = PpnCollections.currentView(selectedControl);
  // Share what's on screen the documented way: the table and the view's filter. Authored agents don't read it yet
  // (Microsoft Copilot and future agents can), so the prompt below still carries the context.
  try {
    await copilot.updateContext(Object.assign({ entity: "dyn365bc_salesinvoice_v2_0" },
      view.fetchXml ? { filterXML: view.fetchXml } : {}, view.name ? { view: view.name } : {}));
  } catch (e) { /* context is a bonus */ }

  var gptId = await PpnCollections.defaultAgentId();
  var noSelection = !selectedIds || !selectedIds.length;
  if (noSelection && view.name && PpnCollections.KNOWN_VIEWS[view.name]) {
    // A standard view: name it, and let the agent's tools rebuild the same set (overdue, open, demo customers).
    await copilot.openM365CopilotPanel();
    return copilot.sendPromptToM365Copilot(
      "Use the Collections tools to prioritize the invoices in my " + view.name + " view and tell me which to chase first, and how.",
      gptId ? { gptId: gptId } : undefined);
  }

  // A selection, or a view the tools can't reproduce: name the rows themselves.
  var ids = (selectedIds || []).map(function (id) { return String(id).replace(/[{}]/g, "").toLowerCase(); });
  var scope = "I selected";
  if (!ids.length) {
    // Nothing selected in another view: use the invoices visible in it.
    try {
      selectedControl.getGrid().getRows().forEach(function (row) {
        ids.push(String(row.getData().getEntity().getId()).replace(/[{}]/g, "").toLowerCase());
      });
    } catch (e) { /* not a grid */ }
    scope = "in my current view";
  }
  if (!ids.length) return PpnCollections.alert("Select one or more invoices first.");
  if (ids.length > PpnCollections.MAX_SELECTED) ids = ids.slice(0, PpnCollections.MAX_SELECTED);

  // One read per invoice: the BC virtual table rejects some OR filters, and 20 small reads are fast enough.
  var rows = await Promise.all(ids.map(function (id) {
    return Xrm.WebApi.retrieveRecord("dyn365bc_salesinvoice_v2_0", id,
      "?$select=dyn365bc_number,dyn365bc_customernumber,dyn365bc_customername").catch(function () { return null; });
  }));
  var invoices = rows.filter(function (r) { return r && r.dyn365bc_number; });
  if (!invoices.length) return PpnCollections.alert("Couldn't read the selected invoices.");

  var list = invoices.map(function (r) {
    return r.dyn365bc_number + " (" + r.dyn365bc_customername + ", " + r.dyn365bc_customernumber + ")";
  }).join(", ");
  var prompt = "Use the Collections tools to look at the " + invoices.length + " invoice" + (invoices.length > 1 ? "s" : "") +
    " " + scope + " and tell me which to chase first, and how: " + list + ".";

  await copilot.openM365CopilotPanel();
  await copilot.sendPromptToM365Copilot(prompt, gptId ? { gptId: gptId } : undefined);
};

window.PpnCollections = PpnCollections;
