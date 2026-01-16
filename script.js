$(document).ready(function () {

  const USER_EMAIL = "admin@wallet.cl";
  const USER_PASSWORD = "admin123";

  // SALDO INICIAL
  if (!localStorage.getItem("saldo")) {
    localStorage.setItem("saldo", 60000);
  }

  // MOVIMIENTOS
  if (!localStorage.getItem("movimientos")) {
    localStorage.setItem("movimientos", JSON.stringify([]));
  }

  // ALERTAS BOOTSTRAP
  function showAlert(message, type = "success") {
    $("#alertContainer").html(`
      <div class="alert alert-${type} alert-dismissible fade show mt-3" role="alert">
        ${message}
        <button type="button" class="close" data-dismiss="alert">
          <span>&times;</span>
        </button>
      </div>
    `);
  }

  // LOGIN
  $("#loginForm").on("submit", function (e) {
    e.preventDefault();

    const email = $("#email").val();
    const password = $("#password").val();

    if (!email || !password) {
      showAlert("Debes completar todos los campos", "warning");
      return;
    }

    if (email === USER_EMAIL && password === USER_PASSWORD) {
      showAlert("Bienvenido", "success");
      setTimeout(() => {
        window.location.href = "menu.html";
      }, 1200);
    } else {
      showAlert("Email o contraseña incorrectos", "danger");
    }
  });

  // DEPÓSITO
  $("#depositForm").on("submit", function (e) {
    e.preventDefault();

    const amount = parseInt($("#depositAmount").val());

    if (!amount || amount <= 0) {
      showAlert("Ingresa un monto válido", "warning");
      return;
    }

    let saldo = parseInt(localStorage.getItem("saldo"));
    saldo += amount;
    localStorage.setItem("saldo", saldo);

    const movimientos = JSON.parse(localStorage.getItem("movimientos"));
    movimientos.push({
      tipo: "depósito",
      monto: amount,
      fecha: new Date().toLocaleDateString("es-CL")
    });
    localStorage.setItem("movimientos", JSON.stringify(movimientos));

    showAlert(`Depósito realizado: $${amount.toLocaleString("es-CL")}`, "success");

    setTimeout(() => {
      window.location.href = "menu.html";
    }, 1500);
  });

  // ENVÍO
  $("#sendForm").on("submit", function (e) {
    e.preventDefault();

    const amount = parseInt($("#sendAmount").val());
    let saldo = parseInt(localStorage.getItem("saldo"));

    if (!amount || amount <= 0) {
      showAlert("Monto inválido", "warning");
      return;
    }

    if (amount > saldo) {
      showAlert("Saldo insuficiente", "danger");
      return;
    }

    saldo -= amount;
    localStorage.setItem("saldo", saldo);

    const movimientos = JSON.parse(localStorage.getItem("movimientos"));
    movimientos.push({
      tipo: "envío",
      monto: amount,
      fecha: new Date().toLocaleDateString("es-CL")
    });
    localStorage.setItem("movimientos", JSON.stringify(movimientos));

    showAlert(`Envío realizado: $${amount.toLocaleString("es-CL")}`, "success");

    setTimeout(() => {
      window.location.href = "menu.html";
    }, 1500);
  });

  // SALDO EN MENU
  if ($("#saldoTexto").length) {
    $("#saldoTexto").text(
      "$" + parseInt(localStorage.getItem("saldo")).toLocaleString("es-CL")
    );
  }

  // MOSTRAR MOVIMIENTOS
  if ($("#transactionsTable").length) {
    const movimientos = JSON.parse(localStorage.getItem("movimientos")) || [];
    $("#transactionsTable").html("");

    movimientos.reverse().forEach(mov => {
      const isDeposito = mov.tipo === "depósito";

      $("#transactionsTable").append(`
        <tr>
          <td>${isDeposito ? "Depósito" : "Envío"}</td>
          <td class="text-right ${isDeposito ? "text-success" : "text-danger"}">
            ${isDeposito ? "+" : "-"} $${mov.monto.toLocaleString("es-CL")}
          </td>
          <td class="text-right">${mov.fecha}</td>
        </tr>
      `);
    });
  }

  // LOGOUT
  $("#logoutBtn").on("click", function () {
    showAlert("Sesión cerrada correctamente", "info");
    setTimeout(() => {
      window.location.href = "login.html";
    }, 1000);
  });

});

