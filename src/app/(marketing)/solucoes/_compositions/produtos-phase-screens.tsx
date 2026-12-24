/* O mesmo produto fictício nas três etapas: rascunho, primeira versão em uso e
   plataforma. São telas decorativas; o texto da seção conta a mesma história. */

const days = [
  { week: "Seg", day: "12" },
  { week: "Ter", day: "13" },
  { week: "Qua", day: "14" },
  { week: "Qui", day: "15" },
] as const;

const hours = ["09:00", "10:30", "14:00", "16:30"] as const;

const menu = ["Agenda", "Clientes", "Equipe", "Unidades", "Relatórios"];

/* dia (coluna), início (linha), duração em linhas, tom e nome de cada horário */
const bookings = [
  { day: 1, start: 1, label: "Avaliação", span: 2, tone: "bone" },
  { day: 1, start: 4, label: "Retorno", span: 1, tone: "steel" },
  { day: 2, start: 2, label: "Sessão", span: 2, tone: "red" },
  { day: 3, start: 1, label: "Retorno", span: 1, tone: "steel" },
  { day: 3, start: 3, label: "Avaliação", span: 2, tone: "bone" },
  { day: 4, start: 2, label: "Retorno", span: 1, tone: "bone" },
  { day: 4, start: 4, label: "Sessão", span: 2, tone: "steel" },
  { day: 5, start: 1, label: "Sessão", span: 2, tone: "steel" },
  { day: 5, start: 4, label: "Avaliação", span: 1, tone: "red" },
] as const;

const agendaDays = ["Seg", "Ter", "Qua", "Qui", "Sex"] as const;

export function PrototypeScreen() {
  return (
    <div data-phase-prototype="">
      <div data-sketch="back">
        <span data-sketch-line="" />
        <span data-sketch-box="" />
        <span data-sketch-line="short" />
      </div>
      <div data-sketch="front">
        <p>Escolher horário</p>
        <span data-sketch-line="" />
        <div data-sketch-grid="">
          {hours.map((hour) => (
            <span key={hour} />
          ))}
        </div>
        <span data-sketch-line="short" />
        <span data-sketch-action="">Confirmar</span>
      </div>
    </div>
  );
}

export function MvpScreen() {
  return (
    <div data-phase-mvp="">
      <p data-mvp-title="">Escolha um horário</p>
      <div data-mvp-days="">
        {days.map(({ week, day }) => (
          <span key={day} data-selected={day === "13" ? "" : undefined}>
            {week}
            <strong>{day}</strong>
          </span>
        ))}
      </div>
      <div data-mvp-hours="">
        {hours.map((hour) => (
          <span key={hour} data-selected={hour === "10:30" ? "" : undefined}>
            {hour}
          </span>
        ))}
      </div>
      <p data-mvp-summary="">Terça, 13, às 10:30</p>
      <span data-mvp-action="">Confirmar horário</span>
    </div>
  );
}

export function SaasScreen() {
  return (
    <div data-phase-saas="">
      <div data-saas-menu="">
        {menu.map((item, index) => (
          <span key={item} data-selected={index === 0 ? "" : undefined}>
            {item}
          </span>
        ))}
      </div>
      <div data-saas-main="">
        <div data-saas-bar="">
          <p>Agenda da equipe</p>
          <span>Administrador</span>
        </div>
        <div data-saas-week="">
          {agendaDays.map((day) => (
            <span key={day}>{day}</span>
          ))}
        </div>
        <div data-saas-agenda="">
          {bookings.map(({ day, start, span, tone, label }) => (
            <span
              key={`${day}-${start}`}
              data-tone={tone}
              style={{ gridColumn: day, gridRow: `${start} / span ${span}` }}
            >
              {label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
