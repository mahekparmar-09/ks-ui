import Card from "@/components/common/Card";
import type { Translations } from "@/i18n/types";
import { nextToken } from "@/data/mockQueueData";

interface Props {
  t: Translations;
  currentToken: string;
  farmerToken: string;
}

/** Generates a short list of tokens between current and farmer's token, capped for readability. */
function buildTokenSequence(currentToken: string, farmerToken: string): string[] {
  const sequence: string[] = [currentToken];
  let cursor = currentToken;
  let guard = 0;
  while (cursor !== farmerToken && guard < 12) {
    cursor = nextToken(cursor);
    sequence.push(cursor);
    guard++;
  }
  // Cap the "waiting" tokens shown between current and the farmer's token
  if (sequence.length > 6) {
    return [sequence[0], "…", ...sequence.slice(-4)];
  }
  return sequence;
}

export default function QueueVisualization({ t, currentToken, farmerToken }: Props) {
  const tokens = buildTokenSequence(currentToken, farmerToken);

  return (
    <Card className="p-5 sm:p-6" as="section">
      <h3 className="text-sm font-bold text-ks-text/70">{t.queuePage.visualization.heading}</h3>

      <ul className="mt-4 flex flex-col items-center gap-2">
        {tokens.map((token, i) => {
          const isFarmer = token === farmerToken;
          const isCurrent = i === 0;
          const isEllipsis = token === "…";

          if (isEllipsis) {
            return (
              <li key={`ellipsis-${i}`} className="py-1 text-ks-text/30" aria-hidden="true">
                ⋮
              </li>
            );
          }

          return (
            <li key={token}>
              <div
                className={`flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold ${
                  isFarmer
                    ? "border-2 border-ks-green-deep bg-ks-gold-soft text-ks-green-deep"
                    : isCurrent
                    ? "bg-ks-green-leaf/15 text-ks-green-deep"
                    : "bg-ks-bg text-ks-text/60"
                }`}
              >
                {token}
                {isCurrent && (
                  <span className="text-[10px] font-semibold uppercase text-ks-green-deep/70">
                    {t.queuePage.visualization.nowServing}
                  </span>
                )}
                {isFarmer && !isCurrent && (
                  <span className="text-[10px] font-semibold uppercase text-ks-green-deep/70">
                    {t.queuePage.visualization.yourToken}
                  </span>
                )}
              </div>
            </li>
          );
        })}
      </ul>

      <p className="mt-4 text-center text-[11px] text-ks-text/40">{t.queuePage.visualization.demoNote}</p>
    </Card>
  );
}
