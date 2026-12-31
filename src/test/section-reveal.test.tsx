import { render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { Route } from '@/routes/index';

it('staggers section content and replays its entrance after leaving through either edge', () => {
  const updateByElement = new Map<Element, (entry: IntersectionObserverEntry) => void>();
  const unobserve = vi.fn();
  const animate = vi.fn(() => ({ cancel: vi.fn() }));
  const originalAnimate = Object.getOwnPropertyDescriptor(Element.prototype, 'animate');
  Object.defineProperty(Element.prototype, 'animate', { configurable: true, value: animate });
  vi.stubGlobal('IntersectionObserver', class {
    constructor(private readonly callback: IntersectionObserverCallback) {}
    observe(element: Element) {
      updateByElement.set(element, entry => this.callback([entry], this as unknown as IntersectionObserver));
    }
    unobserve = unobserve;
    disconnect() {}
  });
  vi.stubGlobal('ResizeObserver', class {
    observe() {}
    disconnect() {}
  });

  const Home = Route.options.component!;
  const page = render(<Home />);

  try {
    const heading = screen.getByRole('heading', { name: /Cada arremesso/i });
    const label = screen.getByText('As estrelas das nossas águas');
    const section = heading.closest('section');
    const intersect = (target: Element, isIntersecting = true, bottom = 100) => {
      updateByElement.get(target)?.({
        target, isIntersecting, boundingClientRect: { bottom },
      } as IntersectionObserverEntry);
    };

    expect(section).not.toHaveClass('section-reveal-pending');
    intersect(label);
    expect(label).not.toHaveClass('section-reveal-pending');
    expect(heading).toHaveClass('section-reveal-pending');
    intersect(heading);
    expect(heading).not.toHaveClass('section-reveal-pending');
    expect(animate.mock.contexts).toEqual([label, heading]);
    expect(animate).toHaveBeenNthCalledWith(1, expect.any(Array), expect.objectContaining({ delay: 0 }));
    expect(animate).toHaveBeenNthCalledWith(2, expect.any(Array), expect.objectContaining({ delay: 160 }));
    expect(unobserve).not.toHaveBeenCalled();

    // A temporary intersection change caused by the animation must not restart it.
    intersect(heading, false);
    intersect(heading);
    expect(animate).toHaveBeenCalledTimes(2);

    intersect(heading, false, -1);
    expect(heading).toHaveClass('section-reveal-pending');
    intersect(heading);
    expect(animate.mock.contexts).toEqual([label, heading, heading]);

    const animation = animate.mock.results[2]!.value as unknown as Animation;
    animation.onfinish?.call(animation, {} as AnimationPlaybackEvent);
    intersect(heading, false);
    expect(heading).toHaveClass('section-reveal-pending');
    intersect(heading);
    expect(animate.mock.contexts).toEqual([label, heading, heading, heading]);
  } finally {
    page.unmount();
    if (originalAnimate) Object.defineProperty(Element.prototype, 'animate', originalAnimate);
    else Reflect.deleteProperty(Element.prototype, 'animate');
    vi.unstubAllGlobals();
  }
});
