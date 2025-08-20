<template>
    <div class="sidebar" :class="{hover: sidebarHover, close: !opened}" style="height: var(--window-height)">
        <div class="sidebar_bg" style="height: var(--window-height)"></div>
        <div class="sidebar_toggle" @click="sidebarToggle">
            <svg xmlns="http://www.w3.org/2000/svg" height="1em" viewBox="0 0 448 512">
                <path d="M16 132h416c8.837 0 16-7.163 16-16V76c0-8.837-7.163-16-16-16H16C7.163 60 0 67.163 0 76v40c0 8.837 7.163 16 16 16zm0 160h416c8.837 0 16-7.163 16-16v-40c0-8.837-7.163-16-16-16H16c-8.837 0-16 7.163-16 16v40c0 8.837 7.163 16 16 16zm0 160h416c8.837 0 16-7.163 16-16v-40c0-8.837-7.163-16-16-16H16c-8.837 0-16 7.163-16 16v40c0 8.837 7.163 16 16 16z"/>
            </svg>
        </div>
        <div class="sidebar_menu">
            <SubMenu @mouseover="sidebarHover = true" @mouseleave="sidebarHover=false">
                <template v-slot:head>
                    <div class="menu_text">Home</div>
                </template>
                <template v-slot:body>
                    <div class="menu_dropdown_item">
                        <div class="menu_dropdown_item_text">Home 1</div>
                    </div>
                    <div class="menu_dropdown_item">
                        <div class="menu_dropdown_item_text">Home 2</div>
                    </div>
                </template>
            </SubMenu>
        </div>
    </div>
</template>


<script setup>
const sidebarHover = ref(false);
const opened = ref(true);
const sidebarToggle = () => {
    opened.value = !opened.value;
}

provide('sideBarOpened', opened)
</script>
