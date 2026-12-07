document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("brandName").textContent = SITE_CONFIG.brandName;
    document.getElementById("brandTagline").textContent =
        SITE_CONFIG.brandTagline;
    document.getElementById("heroTitle").textContent = SITE_CONFIG.heroTitle;
    document.getElementById("heroSubtitle").textContent =
        SITE_CONFIG.heroSubtitle;
    document.getElementById("workHours").textContent = SITE_CONFIG.workHours;
    document.getElementById("addressText").textContent = SITE_CONFIG.address;
    document.getElementById("tgText").textContent = SITE_CONFIG.telegramHandle;

    const phoneLink = document.getElementById("phoneLink");
    phoneLink.textContent = SITE_CONFIG.phoneDisplay;
    phoneLink.href = "tel:" + SITE_CONFIG.phoneRaw;

    const specsContainer = document.getElementById("specsContainer");
    SITE_CONFIG.specs.forEach((item) => {
        const div = document.createElement("div");
        div.className = "fact-item";
        div.innerHTML = `<span class="fact-label">${item.label}</span><span class="fact-val">${item.val}</span>`;
        specsContainer.appendChild(div);
    });

    const servicesContainer = document.getElementById("servicesContainer");
    const problemInput = document.getElementById("clientProblem");

    SITE_CONFIG.services.forEach((srv) => {
        const row = document.createElement("div");
        row.className = "price-row";
        row.innerHTML = `
            <div>
                <div class="price-title">${srv.title}</div>
                <div class="price-desc">${srv.desc}</div>
            </div>
            <div class="price-cost">${srv.price}</div>
            <button type="button" class="btn-select">Выбрать</button>
        `;
        row.querySelector(".btn-select").addEventListener("click", () => {
            problemInput.value = `Интересует: ${srv.title} (${srv.price}). `;
            document
                .getElementById("order-form")
                .scrollIntoView({ behavior: "smooth" });
            problemInput.focus();
        });
        servicesContainer.appendChild(row);
    });

    const form = document.getElementById("leadForm");
    const statusBox = document.getElementById("formStatus");
    const submitBtn = document.getElementById("submitBtn");

    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        submitBtn.disabled = true;
        submitBtn.textContent = "Отправка...";
        statusBox.style.display = "none";

        const payload = {
            name: document.getElementById("clientName").value.trim(),
            phone: document.getElementById("clientPhone").value.trim(),
            car:
                document.getElementById("clientCar").value.trim() ||
                "Бытовая техника",
            problem:
                "[VOLT 72] " +
                (problemInput.value.trim() || "Запрос на выезд мастера"),
        };

        try {
            const response = await fetch(SITE_CONFIG.workerUrl, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });
            const data = await response.json();

            if (response.ok && data.ok) {
                statusBox.className = "form-status success";
                statusBox.textContent = `Заявка №${data.leadId || ""} принята. Перезвоню в течение 5-10 минут.`;
                statusBox.style.display = "block";
                form.reset();
            } else {
                throw new Error(data.error || "Ошибка сервера");
            }
        } catch (err) {
            statusBox.className = "form-status error";
            statusBox.textContent =
                "Не удалось отправить заявку через форму. Позвоните напрямую по номеру в шапке.";
            statusBox.style.display = "block";
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = "Отправить заявку мастеру";
        }
    });
});
