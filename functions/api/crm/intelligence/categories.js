import { SECTORS } from "../../../../crm/shared/taxonomy.mjs";
import { requireCrmApi } from "../../../_lib/crm-api.js";
import { json } from "../../../_lib/http.js";
import { supabaseErrorResponse, supabaseFetchAll } from "../../../_lib/supabase.js";

export async function onRequest(context) {
  const guard = await requireCrmApi(context, ["GET"]);
  if (guard) return guard;
  try {
    return json({ ok: true, categories: SECTORS.map(s => s.id) });
  } catch (error) {
    return supabaseErrorResponse(error);
  }
}
