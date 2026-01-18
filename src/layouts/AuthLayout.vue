<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background-light to-background-dark relative overflow-hidden">
    <div class="absolute inset-0 bg-gradient-mesh opacity-60"></div>
    
    <div class="absolute top-20 left-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float"></div>
    <div class="absolute bottom-20 right-20 w-[500px] h-[500px] bg-primary-500/10 rounded-full blur-3xl animate-float-slow" style="animation-delay: 2s;"></div>
    <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-success/8 rounded-full blur-3xl animate-float" style="animation-delay: 4s;"></div>
    <div class="absolute top-10 right-1/4 w-64 h-64 bg-info/8 rounded-full blur-3xl animate-float-slow" style="animation-delay: 1s;"></div>
    
    <div class="max-w-md w-full mx-4 relative z-10 animate-scale-in">
      <slot />
    </div>
  </div>
</template>
