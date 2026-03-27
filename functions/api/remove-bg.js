export async function onRequest(context) {
    if (context.request.method !== 'POST') {
        return new Response('Method not allowed', { status: 405 });
    }

    try {
        const formData = await context.request.formData();
        const image = formData.get('image');

        if (!image) {
            return new Response(JSON.stringify({ error: '未上传图片' }), { 
                status: 400,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        const apiFormData = new FormData();
        apiFormData.append('image_file', image);
        apiFormData.append('size', 'auto');

        const response = await fetch('https://api.remove.bg/v1.0/removebg', {
            method: 'POST',
            headers: {
                'X-Api-Key': context.env.REMOVEBG_API_KEY
            },
            body: apiFormData
        });

        if (!response.ok) {
            throw new Error('API 调用失败');
        }

        const imageBlob = await response.blob();
        return new Response(imageBlob, {
            headers: {
                'Content-Type': 'image/png',
                'Access-Control-Allow-Origin': '*'
            }
        });
    } catch (error) {
        return new Response(JSON.stringify({ error: '处理失败，请重试' }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }
}
