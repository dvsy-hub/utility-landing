import { JourneyStage } from './JourneyStage';
import { AddressScene } from './scenes/AddressScene';
import { AnalyticsScene } from './scenes/AnalyticsScene';
import { FinalScene } from './scenes/FinalScene';
import { MeterScene } from './scenes/MeterScene';
import { PricingScene } from './scenes/PricingScene';
import { ProvidersScene } from './scenes/ProvidersScene';

export function Journey() {
  return (
    <JourneyStage>
      <AddressScene />
      <ProvidersScene />
      <AnalyticsScene />
      <PricingScene />
      <MeterScene />
      <FinalScene />
    </JourneyStage>
  );
}
