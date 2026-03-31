async function getBalance() {
  const res = await fetch("http://localhost:3000/admin/balance");
  const data = await res.json();

  document.getElementById("balance").innerText =
    "Balance: $" + data.balance;
}

async function withdrawFunds() {
  const amount = document.getElementById("amount").value;
  const wallet = document.getElementById("wallet").value;
  const network = document.getElementById("network").value;

  const res = await fetch("http://localhost:3000/admin/withdraw", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      amount,
      wallet,
      network
    })
  });

  const data = await res.json();

  if (data.success) {
    alert("Withdrawal Successful! TX: " + data.withdrawal.txHash);
    getBalance();
    loadWithdrawals();
  } else {
    alert(data.message);
  }
}

async function loadWithdrawals() {
  const res = await fetch("http://localhost:3000/admin/withdrawals");
  const data = await res.json();

  const list = document.getElementById("history");
  list.innerHTML = "";

  data.withdrawals.forEach(w => {
    const item = document.createElement("div");
    item.innerHTML = `
      <p>💰 $${w.amount} → ${w.wallet}</p>
      <p>🌐 ${w.network}</p>
      <p>🔗 ${w.txHash}</p>
      <hr/>
    `;
    list.appendChild(item);
  });
}

getBalance();
loadWithdrawals();