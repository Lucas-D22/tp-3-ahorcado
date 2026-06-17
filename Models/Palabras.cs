public class Palabras
{
    private List<string> palabras;

    public Palabras()
    {
        palabras = new List<string> { "COMPUTADORA", "UNIVERSIDAD", "BIBLIOTECA", "AEROPUERTO", "FOTOGRAFIA", "MATEMATICA", "TECNOLOGIA", "ARQUITECTURA" };
    }

    public string obtenerPalabra()
    {
        Random random = new Random();
        string palabraAleatoria = palabras[random.Next(palabras.Count)];
        return palabraAleatoria;
    }
}