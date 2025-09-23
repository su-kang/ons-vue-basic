<template>
  <div>
    <h1>Vue 반응성 기초</h1>

    <!-- 1. ref -->
    <section>
      <h2>1. ref</h2>
      <p>count 값: {{ count }}</p>
      <button @click="count++">+1 증가</button>
    </section>

    <!-- 2. reactive -->
    <section>
      <h2>2. reactive</h2>
      <p>사용자: {{ user.name }} ({{ user.age }}세)</p>
      <button @click="user.age++">나이 증가</button>
    </section>

    <!-- 3. computed vs function -->
    <section>
      <h2>3. computed vs function</h2>
      <input v-model="firstName" placeholder="이름" />
      <input v-model="lastName" placeholder="성" />

      <!-- computed -->
      <p>풀네임 (computed): {{ fullName }}</p>

      <!-- function -->
      <p>풀네임 (function): {{ getFullName() }}</p>
    </section>

    <!-- 4. watch -->
    <section>
      <h2>4. watch</h2>
      <input v-model="keyword" placeholder="검색어 입력" />
      <p>검색 결과: {{ result }}</p>
    </section>
  </div>
</template>

<script setup>
import { computed, reactive, ref, watch } from "vue";

// 1. ref
const count = ref(0);

// 2. reactive
const user = reactive({
  name: "홍길동",
  age: 20,
});

// 3. computed vs function
const firstName = ref("");
const lastName = ref("");

const fullName = computed(() => {
  console.log("✅ computed 실행");
  return lastName.value + firstName.value;
});

function getFullName() {
  console.log("⚡ function 실행");
  return lastName.value + firstName.value;
}

// 4. watch
const keyword = ref("");
const result = ref("");

watch(keyword, (newVal, oldVal) => {
  if (newVal) {
    result.value = `"${newVal}"에 대한 검색 결과를 가져오는 중...`;
  } else {
    result.value = "검색어를 입력하세요";
  }
});
</script>
