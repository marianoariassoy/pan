import Container from "@/components/container";
import Galeria from "@/components/galeria-artistas";
import Curaduria from "./curaduria";

type Data = {
  title: string;
  text: string;
};

const Artistas = ({ text }: { text: Data[] }) => {
  return (
    <section className="bg-green scroll-m-20" id="artistas">
      <Container>
        <div>
          <h1 className="text-2xl md:text-5xl font-bold text-red mb-8">
            Artistas
          </h1>
          <p className="md:pl-14 whitespace-break-spaces leading-snug">
            {text[7].text}
          </p>
        </div>

        {text[6].text && <Curaduria text={text} />}

        <Galeria />
      </Container>
    </section>
  );
};

export default Artistas;
