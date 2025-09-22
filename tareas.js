function EJ1() {
    let monto = parseFloat(document.getElementById("monto").value);
    let total = monto + (monto * 0.02);
    document.getElementById("r").innerText = `El monto total con interés es: ${total.toFixed(2)}    $`;
}
function EJ2() {
    let sueldo = parseFloat(document.getElementById("sueldo").value);
    let v2 = parseFloat(document.getElementById("v1").value);
    let v1 = parseFloat(document.getElementById("v2").value);
    let v3 = parseFloat(document.getElementById("v3").value);
    let aumento =  (v1 + v2 + v3)* 0.10;
    let total = sueldo + aumento;
    document.getElementById("comision").innerText = `la comisión fue de: ${aumento.toFixed(2)}`;
    document.getElementById("r2").innerText = `El nuevo sueldo es: ${total.toFixed(2)}`;
}
function EJ3() {
    let precio = parseFloat(document.getElementById("precio").value);
    let total = precio - (precio * 0.15);
    document.getElementById("r3").innerText = `El Precio total con descuento es: ${total.toFixed(2)} $`;
}
function EJ4() {
    let p1 = parseFloat(document.getElementById("p1").value);
    let p2 = parseFloat(document.getElementById("p2").value);
    let p3 = parseFloat(document.getElementById("p3").value);
    let examf = parseFloat(document.getElementById("exam-f").value);
    let trabf = parseFloat(document.getElementById("trab-f").value);
    let promedio = (p1 + p2 + p3) / 3;
    let calfinal = (promedio * 0.55) + (examf * 0.30) + (trabf * 0.15);
    document.getElementById("r4").innerText = `La calificación final es: ${calfinal.toFixed(2)}`;
}
function EJ5() {
    let hoy = parseInt(document.getElementById("hoy").value);
    let futuro = parseInt(document.getElementById("futuro").value);
    let edad = futuro - hoy;
    document.getElementById("r5").innerText = `Tu edad es: ${edad.toFixed(2)}`
}
function EJ6() {
    let original= document.getElementById("original").value;
    let Arry=original.split(" ");
    let numeros = ["cero","uno","dos","tres","cuatro","cinco","seis","siete","ocho","nueve"];
    let resultado = Arry.map(p =>{
                let i = numeros.indexOf(p.trim().toLowerCase());
                return i === -1 ? -1 : i;
            });
    document.getElementById("r6").innerText = `Número/s : ${resultado.join(' ')}`;
}
function EJ7() {
    let horas = parseFloat(document.getElementById("horas").value);
    let pago= parseFloat(document.getElementById("pago").value);
    let total;
    if (horas <= 40) {
        total = horas * pago;
    } else {
        let extras = horas - 40;
        if (extras <= 8) {
            total = (40*pago) + (extras*pago*2);
        } else {
            total = (40*pago) + (8*pago*2) + ((extras-8)*pago*3);
        }
    }
    document.getElementById("r7").innerText = `El pago total es: ${total.toFixed(2)} $`;
}
function EJ8() {
    let opc = parseInt(document.getElementById("lista").value);
    let salario = parseFloat(document.getElementById("salario").value);
    let porcentaje;
    //Siwtch hecho de if por que si 
    if(opc==1){porcentaje = 0.05;}
    if(opc==2){porcentaje = 0.07;}
    if(opc==3){porcentaje = 0.10;}
    if(opc==4){porcentaje = 0.15;}
    if(opc==5){porcentaje = 0.20;}
    let resultado = salario * porcentaje;
    document.getElementById("r8").innerText = `La utilidad es: ${resultado.toFixed(2)} $`;
}
//Ejercicio 9: Formulario Validado al perder FOCO
// referencias a elementos del DOM
const form = document.getElementById("registro");
const nombre = document.getElementById("nombre");
const email = document.getElementById("email");
const contraseña = document.getElementById("contraseña");
const comentarios = document.getElementById("comentarios");
const acepto = document.getElementById("terminos");
const r9e = document.getElementById("r9e");
const r9c = document.getElementById("r9c");

// referencias a mensajes de errors
const errNombre = document.getElementById("error-nombre");
const errEmail = document.getElementById("error-email");
const errContraseña = document.getElementById("error-contraseña");
const errComentarios = document.getElementById("error-comentarios");
const errAcepto = document.getElementById("error-terminos");

// patrones de validación
const emailPat = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    // min 6, 1 lower, 1 upper, 1 digit
const contraseñaPat = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/;

// funciones de validación devuelven true/false y muestran mensajes de error
function vNombre() {
    const val = nombre.value.trim();
    if (val === "") {
        errNombre.innerText = "  El nombre es obligatorio.";
        return false;
    }
    errNombre.innerText = "";
    return true;
}
function vEmail() {
const val = email.value.trim();
    if (val === "") {
        errEmail.innerText = "  Falta el email.";
        return false;
    }
    if (!emailPat.test(val)) {
        errEmail.innerText = "  formato no válido.";
        return false;
    }
    errEmail.innerText = "";
    return true;
}
function vContraseña() {
    const val = contraseña.value;
    if (val.length < 6) {
        errContraseña.innerText = "  La contraseña debe tener al menos 6 caracteres.";
        return false;
    }
    if (!contraseñaPat.test(val)) {
        errContraseña.innerText = "  La contraseña debe contener minúscula, mayúscula y un dígito.";
        return false;
    }
    errContraseña.innerText = "";
    return true;
}
function vComentarios() {
    const val = comentarios.value.trim();
    if (val === "") {
        errComentarios.innerText = "  faltan comentarios.";
        return false;
    }
    if (val.length > 50) { 
        errComentarios.innerText = "  excede de 50 caracteres.";
        return false;
    }
    errComentarios.innerText = "";
    return true;
}
function vAcepto() {
    if (!acepto.checked) {
        errAcepto.innerText = "  Debe aceptar los términos.";
        return false;
    }
    errAcepto.innerText = "";
    return true;
}
// validar cuando el campo pierde el foco (blur)
nombre.addEventListener("blur", vNombre);
email.addEventListener("blur", vEmail);
contraseña.addEventListener("blur", vContraseña);
comentarios.addEventListener("blur", vComentarios);
acepto.addEventListener("change", vAcepto);

// validar al enviar
form.addEventListener("submit", 
    function(e) {
        e.preventDefault();
        const vN = vNombre();
        const vE = vEmail();
        const vP = vContraseña();
        const vC = vComentarios();
        const vA = vAcepto();

        if (vN && vE && vP&& vC && vA) {
            r9c.innerText = "Formulario válido.";
            r9e.innerText = "";
        } else {
            r9e.innerText = "Formulario inválido.";
            r9c.innerText = "";
        }
    }
);
//Ejercicio 10: Eliminar <script>...</script> de una cadena HTML
function boton() {
    let htmlInput = document.getElementById("html").value;
    let sanitizar = htmlInput.replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '');
    document.getElementById("r10").innerText = sanitizar;
}
document.getElementById("Sanitizar").addEventListener("click",boton);

