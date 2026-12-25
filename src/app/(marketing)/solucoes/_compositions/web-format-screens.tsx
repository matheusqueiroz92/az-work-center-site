import Image from "next/image";

/* Uma marcenaria fictícia nos três formatos: site, campanha e loja. São telas
   decorativas; o texto da seção explica cada formato. */

const art = "/media/solutions/web-growth/demo";

const siteMenu = ["Móveis", "Projetos", "Oficina", "Contato"] as const;

const products = [
  { name: "Banco alto", price: "R$ 390", image: "banco" },
  { name: "Mesa lateral", price: "R$ 640", image: "mesa" },
  { name: "Prateleira dupla", price: "R$ 450", image: "prateleira" },
  { name: "Banco longo", price: "R$ 820", image: "banqueta" },
] as const;

const cart = [products[1], products[2]] as const;

export function SiteScreen() {
  return (
    <div data-demo-site="">
      <div data-demo-bar="">
        <strong>Marcenaria</strong>
        <span data-demo-menu="">
          {siteMenu.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </span>
      </div>
      <div data-demo-site-hero="">
        <Image
          src={`${art}/site.webp`}
          alt=""
          width={1800}
          height={900}
          loading="lazy"
          sizes="(min-width: 80rem) 54rem, 94vw"
        />
        <div>
          <p data-demo-headline="">Móveis feitos para a sua casa.</p>
          <span data-demo-action="">Pedir orçamento</span>
        </div>
      </div>
    </div>
  );
}

export function CampaignScreen() {
  return (
    <div data-demo-campaign="">
      <Image
        src={`${art}/campanha.webp`}
        alt=""
        width={900}
        height={900}
        loading="lazy"
        sizes="(min-width: 54rem) 24rem, 22rem"
      />
      <div data-demo-campaign-form="">
        <p data-demo-headline="">Estante sob medida para a sua sala.</p>
        <span data-demo-field="">Seu nome</span>
        <span data-demo-field="">Seu WhatsApp</span>
        <span data-demo-action="">Quero um orçamento</span>
      </div>
    </div>
  );
}

export function StoreScreen() {
  return (
    <div data-demo-store="">
      <div data-demo-bar="">
        <strong>Loja da marcenaria</strong>
        <span>Carrinho (2)</span>
      </div>
      <div data-demo-store-body="">
        <div data-demo-products="">
          {products.map(({ name, price, image }) => (
            <div key={name}>
              <Image
                src={`${art}/${image}.webp`}
                alt=""
                width={480}
                height={480}
                loading="lazy"
                sizes="(min-width: 54rem) 17rem, 45vw"
              />
              <p>
                <span>{name}</span>
                <strong>{price}</strong>
              </p>
            </div>
          ))}
        </div>
        <div data-demo-cart="">
          <p data-demo-cart-title="">Seu pedido</p>
          {cart.map(({ name, price }) => (
            <p key={name} data-demo-cart-line="">
              <span>{name}</span>
              <span>{price}</span>
            </p>
          ))}
          <p data-demo-cart-line="total">
            <span>Total</span>
            <strong>R$ 1.090</strong>
          </p>
          <span data-demo-action="">Finalizar compra</span>
        </div>
      </div>
    </div>
  );
}
