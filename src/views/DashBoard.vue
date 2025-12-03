
<template>
    <div class=" mx-auto bg-neutral-600 rounded-xl shadow-md overflow-hidden">
        <div
            class="h-screen rounded-t-xl overflow-hidden bg-gradient-to-r from-[#2b4162] to-[#12100e] p-10 flex flex-col justify-center items-center">
            <button
                class="h-11 w-36 justify-center m-[10px] inline-flex items-center px-6 py-3 text-white bg-transparent border-2 rounded-md hover:bg-gray-200 hover:text-gray-600"
                @click="navigatePage('Graph')">
                Graph
            </button>
            <button
                class="h-11 w-36 m-[10px] justify-center inline-flex items-center px-6 py-3 text-white bg-transparent border-2 rounded-md hover:bg-gray-200 hover:text-gray-600"
                @click="navigatePage('findpath')">
                Find Path
            </button>
            <button
                class="h-11 w-36 m-[10px] justify-center inline-flex items-center px-6 py-3 text-white bg-transparent border-2 rounded-md hover:bg-gray-200 hover:text-gray-600"
                @click="navigatePage('arraySort')">
                Array Sorting
            </button>

        </div>

    </div>
</template>
  
<script>

export default {
    name: 'DashBoard',
    data() {
        return {
        };
    },
    props: {
        msg: String,
        rows: Number,
        cols: Number
    },
    mounted() {

    },
    methods: {
        navigatePage(Page) {
            console.log(this.adjacencyList);
            switch (Page) {
                case 'Graph':
                    this.$router.push("/graph");
                    break;
                case 'FindPath':
                    this.$router.push('/findpath');
                    break;
                case 'arraySort':
                    this.$router.push('/arraysort');
                    break;
                default:
                    break;
            }
        }
    },
}
</script>
  
<style scoped>
h3 {
    margin: 40px 0 0;
}

ul {
    list-style-type: none;
    padding: 0;
}

li {
    display: inline-block;
    margin: 0 10px;
}

a {
    color: #42b983;
}
</style>
  