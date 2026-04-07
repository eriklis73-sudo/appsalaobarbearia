export function formatCPF(value) {
  return value
    .replace(/\D/g, "")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d{1,2})$/, "$1-$2")
    .slice(0, 14);
}

export function validateCPF(cpf) {
  cpf = cpf.replace(/\D/g, "");
  if (cpf.length !== 11 || /^(\d)\1+$/.test(cpf)) return false;
  let sum = 0;
  for (let i = 0; i < 9; i++) sum += parseInt(cpf[i]) * (10 - i);
  let r = (sum * 10) % 11;
  if (r === 10 || r === 11) r = 0;
  if (r !== parseInt(cpf[9])) return false;
  sum = 0;
  for (let i = 0; i < 10; i++) sum += parseInt(cpf[i]) * (11 - i);
  r = (sum * 10) % 11;
  if (r === 10 || r === 11) r = 0;
  return r === parseInt(cpf[10]);
}

export const COUNTRIES = [
  { name: "Brasil", code: "BR", ddi: "+55", mask: "(99) 99999-9999", digits: 11 },
  { name: "Estados Unidos", code: "US", ddi: "+1", mask: "(999) 999-9999", digits: 10 },
  { name: "Portugal", code: "PT", ddi: "+351", mask: "999 999 999", digits: 9 },
  { name: "Argentina", code: "AR", ddi: "+54", mask: "999 9999-9999", digits: 10 },
  { name: "México", code: "MX", ddi: "+52", mask: "999 999 9999", digits: 10 },
  { name: "Colômbia", code: "CO", ddi: "+57", mask: "999 9999999", digits: 10 },
  { name: "Chile", code: "CL", ddi: "+56", mask: "9 9999 9999", digits: 9 },
  { name: "Uruguai", code: "UY", ddi: "+598", mask: "9999 9999", digits: 8 },
  { name: "Reino Unido", code: "GB", ddi: "+44", mask: "9999 999999", digits: 10 },
  { name: "Alemanha", code: "DE", ddi: "+49", mask: "999 99999999", digits: 11 },
  { name: "Espanha", code: "ES", ddi: "+34", mask: "999 999 999", digits: 9 },
  { name: "Itália", code: "IT", ddi: "+39", mask: "999 9999999", digits: 10 },
];

export function formatPhone(value, digits) {
  return value.replace(/\D/g, "").slice(0, digits);
}
