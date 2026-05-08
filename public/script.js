async function generateQR() {

    const text = document.getElementById("text").value;

    const response = await fetch("/generate", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ text })
    });

    const data = await response.json();

    if (data.error) return alert(data.error);
    document.getElementById("qrImage").src = data.qr;
}