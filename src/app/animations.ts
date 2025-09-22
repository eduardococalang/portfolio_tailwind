import { trigger, transition, style, animate, query, group, keyframes } from '@angular/animations';

// Animación de Slide (Deslizamiento)
export const slideAnimation = trigger('slide', [
  transition('* => *', [
    style({ transform: 'translateX(-100%)' }),
    animate('500ms ease-in-out', style({ transform: 'translateX(0)' }))
  ])
]);

// Animación de Fade (Aparecer/Desaparecer)
export const fadeAnimation = trigger('fade', [
  transition('* => *', [
    style({ opacity: 0 }),
    animate('500ms ease-in', style({ opacity: 1 }))
  ])
]);

// Animación de Zoom (Acercamiento)
export const zoomAnimation = trigger('zoom', [
  transition('* => *', [
    style({ transform: 'scale(0.5)', opacity: 0 }),
    animate('500ms ease-out', style({ transform: 'scale(1)', opacity: 1 }))
  ])
]);

// Animación de Slide desde la derecha
export const slideFromRightAnimation = trigger('slideRight', [
  transition('* => *', [
    style({ transform: 'translateX(100%)' }),
    animate('500ms ease-in-out', style({ transform: 'translateX(0)' }))
  ])
]);

// Animación de Slide vertical desde arriba
export const slideFromTopAnimation = trigger('slideTop', [
  transition('* => *', [
    style({ transform: 'translateY(-100%)' }),
    animate('500ms ease-in-out', style({ transform: 'translateY(0)' }))
  ])
]);

// Animación de Rotación
export const rotateAnimation = trigger('rotate', [
  transition('* => *', [
    style({ transform: 'rotate(-180deg)', opacity: 0 }),
    animate('600ms ease-in-out', style({ transform: 'rotate(0deg)', opacity: 1 }))
  ])
]);

// Animación de Bounce (Rebote)
export const bounceAnimation = trigger('bounce', [
  transition('* => *', [
    style({ transform: 'translateY(100px)', opacity: 0 }),
    animate('600ms cubic-bezier(0.68, -0.55, 0.27, 1.55)', 
            style({ transform: 'translateY(0)', opacity: 1 }))
  ])
]);

// Animación combinada Fade + Slide
export const fadeSlideAnimation = trigger('fadeSlide', [
  transition('* => *', [
    style({ 
      transform: 'translateX(-50px)', 
      opacity: 0 
    }),
    animate('500ms ease-out', style({ 
      transform: 'translateX(0)', 
      opacity: 1 
    }))
  ])
]);

// Animación para salida (cuando el componente se va)
export const slideOutAnimation = trigger('slideOut', [
  transition('* => *', [
    animate('500ms ease-in-out', style({ transform: 'translateX(100%)' }))
  ])
]);

// Animación más compleja con query para rutas
export const routeSlideAnimation = trigger('routeSlide', [
  transition('* => *', [
    style({ position: 'relative' }),
    query(':enter, :leave', [
      style({
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%'
      })
    ], { optional: true }),
    
    query(':enter', [
      style({ transform: 'translateX(100%)' })
    ], { optional: true }),
    
    group([
      query(':leave', [
        animate('500ms ease-out', style({ transform: 'translateX(-100%)' }))
      ], { optional: true }),
      
      query(':enter', [
        animate('500ms ease-out', style({ transform: 'translateX(0)' }))
      ], { optional: true })
    ])
  ])
]);

export const rebote = trigger('rebote', [
  transition('* => *', [
    animate('5s cubic-bezier(0.68, -0.55, 0.27, 1)', keyframes([
      // 0%
      style({ 
        opacity: 0,
        transform: 'translateY(-250px)',
        offset: 0 
      }),
      // 38%
      style({ 
        opacity: 1,
        transform: 'translateY(0)',
        offset: 0.38 
      }),
      // 55%
      style({ 
        transform: 'translateY(-65px)',
        offset: 0.55 
      }),
      // 72%
      style({ 
        transform: 'translateY(0)',
        offset: 0.72 
      }),
      // 81%
      style({ 
        transform: 'translateY(-28px)',
        offset: 0.81 
      }),
      // 90%
      style({ 
        transform: 'translateY(0)',
        offset: 0.90 
      }),
      // 95%
      style({ 
        transform: 'translateY(-8px)',
        offset: 0.95 
      }),
      // 100%
      style({ 
        transform: 'translateY(0)',
        offset: 1 
      })
    ]))
  ])
]);

// Exportar todas las animaciones en un array para fácil importación
export const allAnimations = [
  slideAnimation,
  fadeAnimation,
  zoomAnimation,
  slideFromRightAnimation,
  slideFromTopAnimation,
  rotateAnimation,
  bounceAnimation,
  fadeSlideAnimation,
  slideOutAnimation,
  routeSlideAnimation,
  rebote

];