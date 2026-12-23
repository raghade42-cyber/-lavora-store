const usdInput = document.getElementById("usd");
const iqdOutput = document.getElementById("iqd");
const checkBtn = document.getElementById("checkBtn");

const SERVER_URL = "https://lavora-store-production.up.railway.app";

usdInput.addEventListener("input", () => {
  const amount = Math.max(0, Number(usdInput.value) || 0);
  iqdOutput.textContent = Math.round(amount * 1450).toLocaleString("en-US") + " د.ع";
});

checkBtn.addEventListener("click", async () => {
  const link = document.getElementById("cartLink").value.trim();

  if (!link) {
    alert("الصقي رابط مشاركة السلة أولاً.");
    return;
  }

  try {
    const response = await fetch(`${SERVER_URL}/shein`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ url: link })
    });

    const data = await response.json();

    alert(data.message);

  } catch (err) {
    alert("تعذر الاتصال بالخادم.");
  }
});
