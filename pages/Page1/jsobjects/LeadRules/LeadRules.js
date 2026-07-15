export default {
  daysSince(dateValue) {
    if (!dateValue) return 0;
    const data = new Date(dateValue);
    const agora = new Date();
    const diffMs = agora - data;
    return diffMs / (1000 * 60 * 60 * 24);
  },

  isHighValue(row) {
    return Number(row.valor_estimado) > 50000;
  },

  isOldNewLead(row) {
    return row.status === "Novo" && this.daysSince(row.status_atualizado_em) > 3;
  },

  shouldHighlight(row) {
    return this.isHighValue(row) || this.isOldNewLead(row);
  },

  rowColor(row) {
    if (this.isHighValue(row)) return "#E8F5E9";
    if (this.isOldNewLead(row)) return "#FFF3E0";
    return "transparent";
  },

  statusColor(row) {
    if (row.status === "Quente") return "#2E7D32";
    if (row.status === "Frio") return "#C62828";
    if (row.status === "Novo") return "#1565C0";
    if (row.status === "Em Contato") return "#EF6C00";
    if (row.status === "Qualificado") return "#6A1B9A";
    if (row.status === "Proposta") return "#00838F";
    if (row.status === "Ganho") return "#1B5E20";
    if (row.status === "Perdido") return "#616161";
    return "#424242";
  },

  alertText(row) {
    if (this.isHighValue(row)) return "Lead de alto valor";
    if (this.isOldNewLead(row)) return "Novo há mais de 3 dias";
    return "";
  }
}