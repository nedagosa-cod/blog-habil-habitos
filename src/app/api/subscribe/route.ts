import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email } = body;

    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { error: "Email inválido" },
        { status: 400 }
      );
    }

    // Aquí iría la lógica para guardar el email en tu base de datos
    // o servicio de email marketing (Mailchimp, ConvertKit, etc.)
    // Por ahora solo retornamos éxito

    // Ejemplo de integración con un servicio:
    // await fetch('https://api.mailchimp.com/3.0/lists/{list-id}/members', {
    //   method: 'POST',
    //   headers: {
    //     'Authorization': `Bearer ${process.env.MAILCHIMP_API_KEY}`,
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify({
    //     email_address: email,
    //     status: 'subscribed',
    //   }),
    // });

    return NextResponse.json(
      { message: "Suscripción exitosa", email },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error en suscripción:", error);
    return NextResponse.json(
      { error: "Error al procesar la suscripción" },
      { status: 500 }
    );
  }
}

