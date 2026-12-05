import { Check, House } from 'lucide-react';
import { copy } from '@/content/copy';
import { DEMO_ADDRESS, PROVIDERS, TOTAL_MONTHLY } from '@/content/demo';
import { ANIM, anim } from '@/lib/anim';
import { formatUah } from '@/lib/format';
import { SERVICE_ICON } from '../serviceIcon';
import { Scene, SceneCaption } from '../Scene';
import styles from './ProvidersScene.module.css';

export function ProvidersScene() {
  return (
    <Scene name={ANIM.sceneProviders} label={copy.providers.title}>
      <div className={styles.captions}>
        <SceneCaption
          compact
          name={ANIM.captionProviders}
          eyebrow={copy.providers.eyebrow}
          title={copy.providers.title}
          text={copy.providers.text}
        />
        <SceneCaption compact name={ANIM.captionBills} eyebrow={copy.bills.eyebrow} title={copy.bills.title} text={copy.bills.text} />
      </div>

      <div className={styles.board} role="list" aria-label={copy.providers.boardLabel}>
        <div className={styles.hub} {...anim(ANIM.hub)}>
          <span className={styles.hubIcon} aria-hidden="true">
            <House size={24} />
          </span>
          <small>{copy.providers.hubFound}</small>
          <b>{DEMO_ADDRESS.label}</b>
          <em>
            {DEMO_ADDRESS.city} · {DEMO_ADDRESS.postcode}
          </em>
          <span className={styles.hubCount}>
            <Check size={13} aria-hidden="true" />
            {copy.providers.hubCount(PROVIDERS.length)}
          </span>
        </div>

        {PROVIDERS.map((provider, index) => {
          const Icon = SERVICE_ICON[provider.kind];
          const isPaid = provider.status === 'paid';
          return (
            <article key={provider.id} className={styles.card} role="listitem" {...anim(ANIM.card)}>
              <div className={styles.head}>
                <span className={`${styles.icon} ${index % 2 === 0 ? styles.iconAcid : ''}`} aria-hidden="true">
                  <Icon size={20} />
                </span>
                <span className={styles.name}>
                  <b>{provider.name}</b>
                  <small>{provider.kindLabel}</small>
                </span>

                <span className={styles.check} aria-hidden="true" {...anim(ANIM.cardCheck)}>
                  <Check size={14} />
                </span>

                <span className={styles.value} {...anim(ANIM.cardAmount)}>
                  <strong>{formatUah(provider.amount)}</strong>
                  <span className={`${styles.status} ${isPaid ? styles.paid : styles.due}`}>
                    {isPaid ? copy.providers.statusPaid : copy.providers.statusDue}
                  </span>
                </span>
              </div>

              <div className={styles.meta} {...anim(ANIM.cardMeta)}>
                <span>
                  {copy.providers.account} •• {provider.account}
                </span>
                <span>{provider.dateLabel}</span>
              </div>
            </article>
          );
        })}
      </div>

      <p className={styles.total} {...anim(ANIM.total)}>
        <span>
          <i aria-hidden="true" />
          {copy.bills.totalLabel}
        </span>
        <b data-count={TOTAL_MONTHLY} data-format="uah" {...anim(ANIM.totalValue)}>
          {formatUah(TOTAL_MONTHLY)}
        </b>
      </p>
    </Scene>
  );
}
