function searchInvestors() {
    const sector = document.getElementById("sector").value;
    const country = document.getElementById("country").value;

    if (sector === "" || country === "") {
        document.getElementById("result").innerHTML =
            "Please enter both sector and country.";
        return;
    }

    document.getElementById("result").innerHTML = `
        <h3>Top Investors in ${sector} (${country})</h3>
        <ol>
            <li>Sequoia Capital – Actively invests in ${sector} startups in ${country}.</li>
            <li>Accel – Supports early-stage and growth-stage ${sector} companies.</li>
            <li>Lightspeed – Focuses on innovative and scalable ${sector} businesses.</li>
        </ol>
    `;
}
