// netlify/functions/send-booking.js

exports.handler = async function (event, context) {
  // Tylko żądania POST są dozwolone
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers": "Content-Type",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
      },
      body: JSON.stringify({ error: "Method Not Allowed" }),
    };
  }

  // Obsługa preflight OPTIONS requestów
  if (event.httpMethod === "OPTIONS") {
    return {
      statusCode: 200,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers": "Content-Type",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
      },
      body: "OK",
    };
  }

  try {
    const data = JSON.parse(event.body);
    const { name, phone, email, service, date, time, notes } = data;

    // Walidacja danych formularza
    if (!name || !phone || !email || !service || !date || !time) {
      return {
        statusCode: 400,
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ error: "Brak wymaganych pól formularza." }),
      };
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    if (!resendApiKey) {
      return {
        statusCode: 500,
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ error: "Błąd konfiguracji serwera (brak klucza RESEND_API_KEY w zmiennych środowiskowych)." }),
      };
    }

    // Przygotowanie szablonu HTML wiadomości e-mail
    const emailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 25px; border: 1px solid #dec58e; background-color: #0c0a09; color: #f5f5f4; border-radius: 8px;">
        <div style="text-align: center; margin-bottom: 25px; border-bottom: 2px solid #dec58e; padding-bottom: 20px;">
          <h1 style="color: #dec58e; font-size: 26px; margin: 0; font-weight: normal; letter-spacing: 2px; text-transform: uppercase;">ZNK Studio</h1>
          <p style="color: #a8a29e; font-size: 14px; margin: 5px 0 0 0;">Nowe zgłoszenie rezerwacji online</p>
        </div>
        
        <p style="font-size: 16px; line-height: 1.6; color: #e7e5e4;">Poniżej znajdują się szczegóły nowej rezerwacji wizyty:</p>
        
        <div style="background-color: #1c1917; padding: 20px; border-radius: 6px; margin: 20px 0;">
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #dec58e; width: 35%; border-bottom: 1px solid #2e2a24;">Klient:</td>
              <td style="padding: 8px 0; color: #f5f5f4; border-bottom: 1px solid #2e2a24;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #dec58e; border-bottom: 1px solid #2e2a24;">Telefon:</td>
              <td style="padding: 8px 0; color: #f5f5f4; border-bottom: 1px solid #2e2a24;">
                <a href="tel:${phone}" style="color: #dec58e; text-decoration: none;">${phone}</a>
              </td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #dec58e; border-bottom: 1px solid #2e2a24;">Adres e-mail:</td>
              <td style="padding: 8px 0; color: #f5f5f4; border-bottom: 1px solid #2e2a24;">
                <a href="mailto:${email}" style="color: #dec58e; text-decoration: none;">${email}</a>
              </td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #dec58e; border-bottom: 1px solid #2e2a24;">Usługa:</td>
              <td style="padding: 8px 0; color: #dec58e; font-weight: bold; border-bottom: 1px solid #2e2a24;">${service}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #dec58e; border-bottom: 1px solid #2e2a24;">Data wizyty:</td>
              <td style="padding: 8px 0; color: #f5f5f4; border-bottom: 1px solid #2e2a24;">${date}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #dec58e; border-bottom: 1px solid #2e2a24;">Godzina:</td>
              <td style="padding: 8px 0; color: #f5f5f4; border-bottom: 1px solid #2e2a24;">${time}</td>
            </tr>
            <tr>
              <td style="padding: 12px 0 0 0; font-weight: bold; color: #dec58e; vertical-align: top;">Uwagi klienta:</td>
              <td style="padding: 12px 0 0 0; color: #d6d3d1; font-style: italic; line-height: 1.5;">
                ${notes ? notes.replace(/\n/g, "<br>") : "Brak uwag"}
              </td>
            </tr>
          </table>
        </div>
        
        <p style="font-size: 14px; color: #a8a29e; text-align: center; margin-top: 30px; border-top: 1px solid #2e2a24; padding-top: 20px;">
          Ta wiadomość została wysłana automatycznie z formularza rezerwacji ZNK Studio.
        </p>
      </div>
    `;

    // Wysłanie e-maila za pomocą Resend API
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${resendApiKey}`,
      },
      body: JSON.stringify({
        from: "ZNK Studio <onboarding@resend.dev>",
        to: ["znkstudio.gm@gmail.com"],
        subject: `Rezerwacja: ${service} - ${name} (${date} o ${time})`,
        html: emailHtml,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Resend API error response:", errorText);
      return {
        statusCode: response.status,
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ error: "Błąd wysyłania przez dostawcę poczty.", details: errorText }),
      };
    }

    const responseData = await response.json();

    return {
      statusCode: 200,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message: "Rezerwacja wysłana pomyślnie!", id: responseData.id }),
    };
  } catch (error) {
    console.error("Netlify function error:", error);
    return {
      statusCode: 500,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ error: "Wewnętrzny błąd serwera przy przetwarzaniu rezerwacji." }),
    };
  }
};
