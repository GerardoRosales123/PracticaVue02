const app = Vue.createApp({
  data() {
    return {
      nombre: '',
      cantidad: 0,
      precio: 0,
      productos: [],
      suma: 0,
      multiplicacion: 0
    }
  },
  methods: {
    guardar() {
      if(this.nombre && this.cantidad > 0 && this.precio > 0){
        
        this.productos.push({
          nombre: this.nombre,
          cantidad: this.cantidad,
          precio: this.precio
        });

        
        this.suma += this.cantidad;
        this.multiplicacion += this.cantidad * this.precio;

        
        this.nombre = '';
        this.cantidad = 0;
        this.precio = 0;
      } else {
        alert("Esta mal");
      }
    },
    eliminar(index) {
      
      this.suma -= this.productos[index].cantidad;
      this.multiplicacion -= this.productos[index].cantidad * this.productos[index].precio;

      
      this.productos.splice(index, 1);
    }
  },
  computed: {
    totalCantidad() {
      return this.suma;
    },
    totalAPagar() {
      return this.multiplicacion;
    }
  }
});

app.mount('#componente');
