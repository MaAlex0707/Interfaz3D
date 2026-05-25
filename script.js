// ── Lista de canciones: cambia los src por tus archivos ──
    const canciones = [
      { src: "CANCIONES/MUSICA.mp3",  nombre: "BLACK SHEEP" },
      { src: "CANCIONES/MUSICA2.mp3", nombre: "TOKYIO DRIFT" },
      { src: "CANCIONES/MUSICA3.mp3", nombre: "KINGSLAYER" },
      { src: "CANCIONES/MUSICA4.mp3", nombre: "PROJECT X" },
      { src: "CANCIONES/MUSICA5.mp3", nombre: "HAIL TO THE KING" },
      { src: "CANCIONES/MUSICA6.mp3", nombre: "CHIC 'N' STU" },
      { src: "CANCIONES/MUSICA7.mp3", nombre: "DU HAST" },
      { src: "CANCIONES/MUSICA8.mp3", nombre: "CLINT EASTWOOD" },
      { src: "CANCIONES/MUSICA9.mp3", nombre: "DON'T STOP 'TILL YOU GET ENOUGH" },
      { src: "CANCIONES/MUSICA10.mp3", nombre: "KILLER QUEEN" },
      { src: "CANCIONES/MUSICA11.mp3", nombre: "BANGARANG" },
      { src: "CANCIONES/MUSICA12.mp3", nombre: "I WAS MADE FOR LOVIN' YOU" }
    ];

    const audio      = document.getElementById('musica');
    const info       = document.getElementById('info');
    let   indice     = 0;
    let   playing    = false;

    // Control de volumen
    const slider = document.getElementById('slider');
    const pct    = document.getElementById('pct');
    slider.addEventListener('input', function () {
      audio.volume        = this.value / 100;
      pct.textContent     = this.value + '%';
      });

    // Cambia canción y reproduce
    function cambiarCancion(i) {
      indice    = i;
      audio.src = canciones[i].src;
      audio.play();
      playing   = true;
      info.textContent = '♪ ' + canciones[i].nombre;
      // Actualiza ícono de pausa en la escena
      const iconoPausa = document.getElementById('iconoPausa');
      if (iconoPausa) iconoPausa.setAttribute('value', '⏸');
    }

    function togglePausa() {
        const iconoPausa = document.getElementById('iconoPausa');
  
        // Si no hay canción cargada, arranca con la primera
        if (!audio.src || audio.src === window.location.href) {
        cambiarCancion(0);
        return;
        }

        if (playing) {
            audio.pause();
            playing = false;
            info.textContent = '⏸ Pausado';
            if (iconoPausa) iconoPausa.setAttribute('value', '▶');
        } else {
            audio.play();
            playing = true;
            info.textContent = '♪ ' + canciones[indice].nombre;
            if (iconoPausa) iconoPausa.setAttribute('value', '⏸');
        }
    }

    function siguiente() {
      cambiarCancion((indice + 1) % canciones.length);
    }

    function anterior() {
      cambiarCancion((indice - 1 + canciones.length) % canciones.length);
    }

    // Al terminar la canción pasa a la siguiente automáticamente
    audio.addEventListener('ended', siguiente);

    // ── Componente: botón pausa/play ──
    AFRAME.registerComponent('boton-pausa', {
      init: function () {
        this.el.addEventListener('click', togglePausa);
      }
    });

    // ── Componente: botón siguiente ──
    AFRAME.registerComponent('boton-siguiente', {
      init: function () {
        this.el.addEventListener('click', siguiente);
      }
    });

    // ── Componente: botón anterior ──
    AFRAME.registerComponent('boton-anterior', {
      init: function () {
        this.el.addEventListener('click', anterior);
      }
    });

    // ── Componente: botón canción directa (recibe index) ──
    AFRAME.registerComponent('boton-cancion', {
      schema: { index: { type: 'int', default: 0 } },
      init: function () {
        const i = this.data.index;
        this.el.addEventListener('click', function () {
          cambiarCancion(i);
        });
      }
    });


    