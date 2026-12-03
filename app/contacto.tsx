import Container from "@/components/container";
import Form from "@/components/form";
import Social from "@/components/social-footer";

const Contacto = () => {
  return (
    <section className="bg-brown text-white" id="contacto">
      <Container>
        <h1 className="text-2xl md:text-4xl font-bold text-white">Contacto</h1>
        <div className="flex flex-col md:flex-row gap-8">
          <div className="flex flex-col items-center justify-between gap-4 py-4 md:py-10">
            <img src="/assets/logo-redondo.svg" alt="Logo" className="w-34" />
            <a
              href="mailto:comunidadpanarte@gmail.com"
              target="_blank"
              className="font-medium hover:underline"
            >
              comunidadpanarte@gmail.com
            </a>
            <Social />
          </div>
          <Form />
        </div>
      </Container>
    </section>
  );
};

export default Contacto;
