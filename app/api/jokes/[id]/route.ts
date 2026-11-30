export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
 
    const { id } = await params;

    // Obter os dados da API
    const url = 'https://jokes.pw.deisi.ulusofona.pt/api/jokes/' + id

    const res = await fetch(url)

    if(!res.ok)
        return Response.json("Erro", {status: res.status})

    const data = await res.json()

    // Enviar os dados para o frontend
    return Response.json(data, {status: 200})
}