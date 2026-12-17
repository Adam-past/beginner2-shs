let timer = null;  // menyimpan interval
    let detik = 0;     // hitungan waktu (per 10ms)

    function tampilkan() {
      let ms  = detik % 100;
      let dtk = Math.floor(detik / 100) % 60;
      let mnt = Math.floor(detik / 6000);

      // tambah angka 0 di depan jika kurang dari 10
      let tampil = pad(mnt) + ":" + pad(dtk) + "." + pad(ms);
      document.getElementById("timer").textContent = tampil;
    }

    function pad(n) {
      return n < 10 ? "0" + n : "" + n;
    }

    function start() {
      if (timer) return; // cegah dobel start
      timer = setInterval(function() {
        detik++;
        tampilkan();
      }, 10);
    }

    function stop() {
      clearInterval(timer);
      timer = null;
    }

    function reset() {
      stop();
      detik = 0;
      tampilkan();
    }