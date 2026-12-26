<!-- expect oxlint: eslint(eqeqeq) -->
<script lang="ts">
    let { value }: { value: number } = $props();
    let isOne = $derived(value == 1);
</script>

<p>{isOne}</p>
