export interface ChartController {
  /** 0 = only the first data point is revealed, 1 = the whole chart. */
  setProgress: (progress: number) => void;
}

// Lets the (server-rendered) scene tree and the timeline share a chart
// without threading a ref through props.
const controllers = new WeakMap<HTMLElement, ChartController>();

export function registerChart(element: HTMLElement, controller: ChartController) {
  controllers.set(element, controller);
  return () => {
    controllers.delete(element);
  };
}

export const getChartController = (element: HTMLElement) => controllers.get(element) ?? null;
