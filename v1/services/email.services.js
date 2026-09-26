import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: Number(process.env.EMAIL_PORT),
    secure: false,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

export const enviarEmailConfirmacionService = async (destinatario, nombre, token) => {
    const linkConfirmacion = `${process.env.APP_URL}/v1/auth/confirmar/${token}`;

    await transporter.sendMail({
        from: process.env.EMAIL_FROM,
        to: destinatario,
        subject: "Confirmá tu cuenta en Mente Criminal",
        html: `
            <h2>¡Hola, ${nombre}!</h2>
            <p>Gracias por registrarte en Mente Criminal. Confirmá tu cuenta haciendo click en el siguiente link:</p>
            <p><a href="${linkConfirmacion}">Confirmar mi cuenta</a></p>
            <p>Este link vence en 24 horas.</p>
        `
    });
}

