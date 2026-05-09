export default {
  async fetch(request, env) {

    // CORS
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'POST',
          'Access-Control-Allow-Headers': 'Content-Type'
        }
      });
    }

    if (request.method !== 'POST') {
      return new Response('Method not allowed', { status: 405 });
    }

    const { email } = await request.json();

    if (!email) {
      return Response.json({ success: false, error: 'Email requerido' }, { status: 400 });
    }

    // Llama a la API de Brevo
    const brevoRes = await fetch('https://api.brevo.com/v3/contacts', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'api-key': env.BREVO_API_KEY   // ← variable de entorno
      },
      body: JSON.stringify({
        email: email,
        listIds: [YOUR_LIST_ID],        // ← reemplaza con el ID de tu lista
        updateEnabled: true
      })
    });

    if (brevoRes.ok || brevoRes.status === 204) {
      return Response.json({ success: true });
    } else {
      const err = await brevoRes.json();
      return Response.json({ success: false, error: err }, { status: 500 });
    }
  }
};