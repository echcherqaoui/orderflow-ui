import { Service } from '@angular/core';

/** Animates a copy of an element flying into the cart. */
@Service()
export class FlyToCartService {
  /** Destination element, registered by CartLink. */
  private target?: HTMLElement;

  /** Sets the destination and returns a function that unregisters it. */
  register(element: HTMLElement): () => void {
    this.target = element;
    return () => {
      this.target === element && (this.target = undefined);
    };
  }

  fly(source: HTMLElement): void {
    const target = this.target;
    // Skip if there's no cart on screen or the user prefers reduced motion
    if (!target?.isConnected || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Distance between the centers of the source and the cart
    const from = source.getBoundingClientRect();
    const to = target.getBoundingClientRect();
    const dx = to.left + to.width / 2 - (from.left + from.width / 2);
    // Clamp so the copy stays visible if the cart is scrolled out of view
    const dy = Math.max(to.top + to.height / 2, 16) - (from.top + from.height / 2);

    const ghost = this.createGhost(source, from);
    document.body.appendChild(ghost);

    // Arc toward the cart while shrinking and fading
    ghost.animate(
      [
        { transform: 'translate(0, 0) scale(1)', opacity: 1 },
        { transform: `translate(${dx / 2}px, ${dy / 2 - 80}px) scale(0.5)`, offset: 0.5 },
        { transform: `translate(${dx}px, ${dy}px) scale(0.08)`, opacity: 0.4 },
      ],
      { duration: 700, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' },
    ).onfinish = () => {
      ghost.remove();
      // Bump the cart on arrival
      target.animate(
        [{ transform: 'scale(1)' }, { transform: 'scale(1.2)' }, { transform: 'scale(1)' }],
        { duration: 300 },
      );
    };
  }

  /** Temporary copy placed exactly over the original. */
  private createGhost(source: HTMLElement, from: DOMRect): HTMLElement {
    const ghost = source.cloneNode(true) as HTMLElement;
    ghost.removeAttribute('id');
    ghost.querySelectorAll('[id]').forEach((el) => el.removeAttribute('id'));
    ghost.setAttribute('aria-hidden', 'true');
    Object.assign(ghost.style, {
      position: 'fixed',
      margin: '0',
      left: `${from.left}px`,
      top: `${from.top}px`,
      width: `${from.width}px`,
      height: `${from.height}px`,
      borderRadius: '1.5rem',
      zIndex: '50',
      pointerEvents: 'none',
    });
    return ghost;
  }
}
