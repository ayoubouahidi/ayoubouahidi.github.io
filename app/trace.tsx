import { useState } from "react";
const flows = [
  [
    ["Publish event", "Publier"],
    ["WebSocket update", "Mise à jour WebSocket"],
    ["Student RSVP", "Inscription"],
  ],
  [
    ["HTTPS :443", "HTTPS :443"],
    ["NGINX → PHP-FPM", "NGINX → PHP-FPM"],
    ["MariaDB volume", "Volume MariaDB"],
  ],
  [
    ["JOIN #1337", "JOIN #1337"],
    ["PRIVMSG #1337", "PRIVMSG #1337"],
    ["Channel broadcast", "Diffusion au salon"],
  ],
  [
    ["Sign image", "Image du signe"],
    ["MobileNetV2", "MobileNetV2"],
    ["On-device result", "Résultat local"],
  ],
  [
    ["Shop", "Boutique"],
    ["Private session", "Session privée"],
    ["Booking", "Réservation"],
  ],
];
export default function Trace({
  index,
  lang,
}: {
  index: number;
  lang: number;
}) {
  const [step, S] = useState(0);
  const labels = flows[index];
  return (
    <div className="trace">
      <strong>{lang ? "Parcours illustré" : "Illustrated workflow"}</strong>
      <div>
        {labels.map((x, i) => (
          <span key={i} className={step === i ? "current" : ""}>
            {x[lang]}
          </span>
        ))}
      </div>
      <button onClick={() => S((step + 1) % labels.length)}>
        {lang ? "Étape suivante" : "Next step"} →
      </button>
      <span role="status">{step + 1} / 3</span>
    </div>
  );
}
