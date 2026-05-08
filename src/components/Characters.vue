<template>
  <select v-on:input="updateValue($event.target.value)" class="form-select form-control" aria-label="Default select example">
    <option value="">Shkonja</option>
    <option value="a">a</option>
    <option value="b">b</option>
    <option value="c">c</option>
    <option value="d">d</option>
    <option value="e">e</option>
    <option value="f">f</option>
    <option value="g">g</option>
    <option value="h">h</option>
    <option value="i">i</option>
    <option value="j">j</option>
    <option value="k">k</option>
    <option value="l">l</option>
    <option value="m">m</option>
    <option value="n">n</option>
    <option value="o">o</option>
    <option value="p">p</option>
    <option value="q">q</option>
    <option value="r">r</option>
    <option value="s">s</option>
    <option value="t">t</option>
    <option value="u">u</option>
    <option value="v">v</option>
    <option value="w">w</option>
    <option value="x">x</option>
    <option value="y">y</option>
    <option value="z">z</option>
  </select>
</template>

<script>
    export default {
        name: "characters",

      data() {
        return {
          char: '',
        }
      },

      methods: {
        updateValue: function (value) {
          this.$emit('input', value)
        }
      }

    }
</script>

<style scoped>

</style>
