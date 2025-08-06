function calculateNetPay() {
  const basic = parseFloat(document.getElementById("basic").value) || 0;
  const benefits = parseFloat(document.getElementById("benefits").value) || 0;

  const gross = basic + benefits;

  // NSSF (Tier I capped at 6000*6% = 360, Tier II capped at 18000*6% = 1080, total capped)
  let nssf = Math.min(gross, 18000) * 0.06;
  nssf = Math.min(nssf, 1080);

  // NHIF (simplified flat rate example - you can use the full bands later)
  let nhif = 1700; // assume basic salary of 100,000+ category

  const taxable = gross - nssf;

  // PAYE calculation (Kenyan PAYE simplified bands)
  let paye = 0;
  if (taxable <= 24000) {
    paye = taxable * 0.1;
  } else if (taxable <= 32333) {
    paye = (24000 * 0.1) + ((taxable - 24000) * 0.25);
  } else {
    paye = (24000 * 0.1) + (8333 * 0.25) + ((taxable - 32333) * 0.3);
  }

  // Personal Relief
  const relief = 2400;
  const finalPayee = Math.max(paye - relief, 0);

  const netPay = gross - (nssf + nhif + finalPayee);

  // Show results
  const resultTable = document.getElementById("result-table");
  resultTable.innerHTML = `
    <tr><td>Gross Salary</td><td>${gross.toLocaleString()}</td></tr>
    <tr><td>NSSF</td><td>${nssf.toLocaleString()}</td></tr>
    <tr><td>NHIF</td><td>${nhif.toLocaleString()}</td></tr>
    <tr><td>Final Payee</td><td>${finalPayee.toLocaleString()}</td></tr>
    <tr><td>NHIF</td><td>${nhif.toLocaleString()}</td></tr>
    <tr><td>Net Pay</td><td>${netPay.toLocaleString()}</td></tr>
  `;
}
