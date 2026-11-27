<script setup lang="ts">
import { Sidebar } from '@/widgets/sidebar';
</script>

<template>
	<main class="w-screen h-screen flex gap-10">
		<Sidebar />
		<RouterView />
	</main>
</template>

<style scoped>

</style>