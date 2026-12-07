document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("pageTitle").textContent =
        SITE_CONFIG.brandName + " | " + SITE_CONFIG.brandTagline;
    document.getElementById("brandName").textContent = SITE_CONFIG.brandName;
    document.getElementById("brandTagline").textContent =
        SITE_CONFIG.brandTagline;
    document.getElementById("heroBadge").textContent = SITE_CONFIG.heroBadge;
    document.getElementById("heroTitle").textContent = SITE_CONFIG.heroTitle;
    document.getElementById("heroSubtitle").textContent =
        SITE_CONFIG.heroSubtitle;

    const specsBox = document.getElementById("heroSpecs");
    SITE_CONFIG.specs.forEach((sp) => {
        const row = document.createElement("div");
        row.className = "spec-row";
        row.innerHTML =
            '<div class="spec-label">' +
            sp.label +
            '</div><div class="spec-val">' +
            sp.val +
            "</div>";
        specsBox.appendChild(row);
    });

    const headerPhone = document.getElementById("headerPhone");
    headerPhone.textContent = SITE_CONFIG.phoneDisplay;
    headerPhone.href = "tel:" + SITE_CONFIG.phoneRaw;

    const contactPhone = document.getElementById("contactPhone");
    contactPhone.textContent = SITE_CONFIG.phoneDisplay;
    contactPhone.href = "tel:" + SITE_CONFIG.phoneRaw;

    document.getElementById("contactAddress").textContent = SITE_CONFIG.address;
    document.getElementById("contactTelegram").textContent =
        "Telegram: " + SITE_CONFIG.telegramHandle;
    document.getElementById("contactHours").textContent = SITE_CONFIG.workHours;
    document.getElementById("footerCopy").textContent =
        "© " +
        new Date().getFullYear() +
        " «" +
        SITE_CONFIG.brandName +
        " | " +
        SITE_CONFIG.brandTagline +
        "».";

    const listContainer = document.getElementById("servicesList");
    SITE_CONFIG.services.forEach((srv, idx) => {
        const item = document.createElement("div");
        item.className = idx === 0 ? "service-item active" : "service-item";
        item.innerHTML =
            '<button type="button" class="service-header">' +
            '<div class="service-title-wrap">' +
            '<span class="service-num">' +
            srv.num +
            "</span>" +
            '<span class="service-title">' +
            srv.title +
            "</span>" +
            "</div>" +
            '<div class="service-meta">' +
            '<span class="service-tag">' +
            srv.tag +
            "</span>" +
            '<span class="service-toggle">+</span>' +
            "</div>" +
            "</button>" +
            '<div class="service-body">' +
            '<div class="service-body-inner">' +
            '<p class="service-desc">' +
            srv.desc +
            "</p>" +
            '<button type="button" class="btn-book-service" data-service="' +
            srv.title +
            '">Выбрать услугу</button>' +
            "</div>" +
            "</div>";
        listContainer.appendChild(item);
    });

    document.querySelectorAll(".service-header").forEach((btn) => {
        btn.addEventListener("click", () => {
            const item = btn.parentElement;
            const isActive = item.classList.contains("active");
            document
                .querySelectorAll(".service-item")
                .forEach((el) => el.classList.remove("active"));
            if (!isActive) item.classList.add("active");
        });
    });

    document.querySelectorAll(".btn-book-service").forEach((btn) => {
        btn.addEventListener("click", () => {
            const serviceName = btn.getAttribute("data-service");
            const symptomsField = document.getElementById("symptoms");
            if (symptomsField && !symptomsField.value.includes(serviceName)) {
                symptomsField.value = symptomsField.value
                    ? serviceName + ". " + symptomsField.value
                    : serviceName + ": ";
            }
            document
                .getElementById("lead")
                .scrollIntoView({ behavior: "smooth" });
            symptomsField.focus();
        });
    });
});

const form = document.getElementById("leadForm");
const statusBox = document.getElementById("formStatus");
const submitBtn = document.getElementById("submitBtn");

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const car = document.getElementById("car").value.trim();
    const symptoms = document.getElementById("symptoms").value.trim();
    const errors =
        document.getElementById("errors").value.trim() || "Не указаны";
    const phone = document.getElementById("phone").value.trim();

    submitBtn.disabled = true;
    statusBox.className = "form-status";
    statusBox.textContent = "Отправляем заявку мастеру...";

    try {
        const response = await fetch(SITE_CONFIG.workerUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                auto: car,
                symptoms: symptoms,
                errors: errors,
                contact: phone,
            }),
        });
        const result = await response.json();
        if (response.ok && result.ok) {
            statusBox.className = "form-status success";
            statusBox.textContent =
                "Заявка №" +
                result.id +
                " принята! Мастер скоро свяжется с вами.";
            form.reset();
        } else {
            throw new Error(result.error || "Ошибка сервера");
        }
    } catch (err) {
        statusBox.className = "form-status error";
        statusBox.textContent =
            "Не удалось отправить заявку. Позвоните нам: " +
            SITE_CONFIG.phoneDisplay;
    } finally {
        submitBtn.disabled = false;
    }
});
