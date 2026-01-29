<template>
  <div class="mt-3">
    <div class="d-flex align-items-center mb-2">
       <div>
           <img src="/images/logoBatoi.png" alt="Logo" style="height: 50px;"> 
       </div>
    </div>
    <h1 class="fw-bold fs-3">BatoiBooks</h1>
    <ul class="list-unstyled">
      <li><RouterLink to="/books">Ver Libros</RouterLink></li>
      <li><RouterLink to="/add-book">Nuevo libro</RouterLink></li>
      <li><RouterLink to="/cart">Ver carrito</RouterLink></li>
      <li><RouterLink to="/about">Acerca de...</RouterLink></li>
    </ul>
  </div>
</template>

<style scoped>

</style>
