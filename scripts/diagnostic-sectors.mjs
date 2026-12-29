import {SECTORS} from '../crm/shared/taxonomy.mjs';
const esc=value=>String(value).replaceAll('&','&amp;').replaceAll('"','&quot;');
export function diagnosticSectors(html,locale) {
 return html.replace(/(<select\b[^>]*id="sector"[^>]*>)[\s\S]*?(<\/select>)/,(_,open,close)=>`${open}\n<option value="">${locale==='fr'?'Sélectionnez votre secteur':'Select your sector'}</option>\n${SECTORS.map(s=>`<option value="${s.id}">${esc(s[locale])}</option>`).join('\n')}\n${close}`);
}
