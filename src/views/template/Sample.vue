<template>
  <div>
    <h1>Vue 템플릿 문법 종합 예제</h1>

    <!-- 1. 문자열 바인딩 -->
    <h2>[문자열 바인딩]</h2>
    <p>{{ message }}</p>

    <!-- 2. HTML 바인딩 -->
    <h2>[HTML 바인딩]</h2>
    <div v-html="htmlContent"></div>

    <!-- 3. 속성 바인딩 -->
    <h2>[속성 바인딩]</h2>
    <img :src="imageUrl" :alt="altText" width="120" />

    <!-- 4. 양방향 데이터 바인딩 -->
    <h2>[양방향 바인딩]</h2>
    <input v-model="username" placeholder="이름을 입력하세요" />
    <p>입력한 이름: {{ username }}</p>

    <!-- 5. 조건부 렌더링 -->
    <h2>[조건부 렌더링]</h2>
    <button @click="toggle">토글</button>
    <p v-if="isVisible">v-if: 현재 보이는 상태 ✅</p>
    <p v-else>v-else: 현재 숨김 상태 ❌</p>
    <p v-show="isVisible">v-show: 보이는 상태 (DOM 유지)</p>

    <!-- 6. 반복 렌더링 -->
    <h2>[반복 렌더링]</h2>
    <h3>과일 목록</h3>
    <ul>
      <li v-for="(fruit, index) in fruits" :key="index">
        {{ index + 1 }}. {{ fruit }}
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref } from "vue";

// 1. 문자열 바인딩
const message = ref("안녕하세요! Vue 문자열 바인딩 🎉");

// 2. HTML 바인딩
const htmlContent = ref('<strong style="color:red">HTML 바인딩</strong> 예제');

// 3. 속성 바인딩
const imageUrl = ref("https://vuejs.org/images/logo.png");
const altText = ref("Vue 로고");

// 4. 양방향 데이터 바인딩
const username = ref("");

// 5. 조건부 렌더링
const isVisible = ref(true);
const toggle = () => {
  isVisible.value = !isVisible.value;
};

// 6. 반복 렌더링
const fruits = ref(["사과", "바나나", "포도"]);
</script>

<style scoped>
h1 {
  color: #42b983;
}
</style>
