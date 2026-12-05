'use client';

import { ArrowRight, Camera, Check, CircleCheck, Droplets, ScanLine, Send, Sparkles } from 'lucide-react';
import { useEffect, useState, type ChangeEvent } from 'react';
import { copy } from '@/content/copy';
import { METER } from '@/content/demo';
import { ANIM, anim } from '@/lib/anim';
import { formatMeterReading } from '@/lib/format';
import { MeterIllustration } from '../MeterIllustration';
import { Scene, SceneCaption } from '../Scene';
import styles from './MeterScene.module.css';

export function MeterScene() {
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  useEffect(
    () => () => {
      if (photoUrl) URL.revokeObjectURL(photoUrl);
    },
    [photoUrl],
  );

  const handlePhoto = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    setPhotoUrl(URL.createObjectURL(file));
  };

  const consumed = METER.current - METER.previous;

  return (
    <Scene name={ANIM.sceneMeter} label={copy.meter.title}>
      <SceneCaption eyebrow={copy.meter.eyebrow} title={copy.meter.title} text={copy.meter.text} />

      <div className={styles.window} role="group" aria-label={copy.meter.windowLabel} {...anim(ANIM.meterWindow)}>
        <div className={styles.photo} {...anim(ANIM.photo)}>
          {photoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element -- blob: URLs cannot go through next/image
            <img className={styles.image} src={photoUrl} alt={copy.meter.uploadedAlt} />
          ) : (
            <MeterIllustration className={styles.image} />
          )}

          <div className={styles.photoTop}>
            <span>
              <i aria-hidden="true" />
              {copy.meter.cameraActive}
            </span>
            <span>
              1× <Camera size={15} aria-hidden="true" />
            </span>
          </div>

          <div className={styles.frame} aria-hidden="true" {...anim(ANIM.cameraFrame)}>
            <i />
            <i />
            <i />
            <i />
            <ScanLine className={styles.focus} size={26} />
          </div>

          <div className={styles.shutter} aria-hidden="true" {...anim(ANIM.shutter)} />

          <div className={styles.scan} aria-hidden="true" {...anim(ANIM.scan)}>
            <span>{copy.meter.scanning}</span>
          </div>

          <span className={styles.sticker} {...anim(ANIM.sticker)}>
            <Camera size={14} aria-hidden="true" />
            {copy.meter.shot}
          </span>

          <div className={styles.photoBottom}>
            <span>{copy.meter.waterMeter(METER.serial)}</span>
            <span>{copy.meter.found}</span>
          </div>

          <label className={styles.upload}>
            <Camera size={15} aria-hidden="true" />
            <span>{copy.meter.upload}</span>
            <input className="sr-only" type="file" accept="image/*" capture="environment" onChange={handlePhoto} />
          </label>
        </div>

        <div className={styles.result} {...anim(ANIM.aiResult)}>
          <div className={styles.resultHead} {...anim(ANIM.aiItem)}>
            <span className={styles.sparkle} aria-hidden="true">
              <Sparkles size={18} />
            </span>
            <div>
              <small>{copy.meter.recognized}</small>
              <b>{copy.meter.accuracy(METER.accuracy)}</b>
            </div>
          </div>

          <p className={styles.reading} {...anim(ANIM.aiItem)}>
            <span data-count={METER.current} data-format="meter" {...anim(ANIM.reading)}>
              {formatMeterReading(METER.current)}
            </span>
            <small>{copy.meter.unit}</small>
            <CircleCheck size={22} aria-hidden="true" />
          </p>

          <dl className={styles.compare} {...anim(ANIM.aiItem)}>
            <div>
              <dt>{copy.meter.previous}</dt>
              <dd>
                {formatMeterReading(METER.previous)} {copy.meter.unit}
              </dd>
            </div>
            <ArrowRight size={16} aria-hidden="true" />
            <div>
              <dt>{copy.meter.consumed}</dt>
              <dd>
                +{consumed} {copy.meter.unit}
              </dd>
            </div>
          </dl>

          <div className={styles.provider} {...anim(ANIM.aiItem)}>
            <span className={styles.providerLogo} aria-hidden="true" {...anim(ANIM.providerLogo)}>
              <Droplets size={16} />
            </span>
            <span className={styles.providerName}>
              <b>{METER.providerName}</b>
              <small>{copy.meter.providerHint(METER.providerAccount)}</small>
            </span>
            <span className={styles.providerOk} aria-hidden="true" {...anim(ANIM.providerOk)}>
              <Check size={14} />
            </span>
          </div>

          <button
            type="button"
            className={`${styles.confirm} ${confirmed ? styles.confirmed : ''}`}
            onClick={() => setConfirmed(true)}
            disabled={confirmed}
            {...anim(ANIM.aiItem)}
          >
            {confirmed ? copy.meter.confirmed : copy.meter.confirm}
            {confirmed ? <Check size={18} aria-hidden="true" /> : <ArrowRight size={18} aria-hidden="true" />}
          </button>

          <p className={styles.status} role="status" {...anim(ANIM.aiItem)}>
            {confirmed ? copy.meter.statusDone(METER.providerName) : copy.meter.statusIdle}
          </p>
        </div>

        <span className={styles.flight} aria-hidden="true" {...anim(ANIM.flight)}>
          <Send size={18} />
        </span>
      </div>
    </Scene>
  );
}
