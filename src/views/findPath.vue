
<template>
    <div class="mx-auto bg-neutral-600 rounded-xl shadow-md overflow-hidden">
        <div class="rounded-t-xl overflow-hidden bg-gradient-to-r from-purple-50 to-purple-100 p-10">
            <button 
                class="inline-flex items-center px-6 py-3 text-gray-500 bg-gray-100 rounded-md hover:bg-gray-200 hover:text-gray-600"
                @click="startTrivarsal()"
                >
                Button Text
            </button>
            <!-- <table class="w-full">
                <tr v-for="i in this.axisX" :key="i" class="flex items-center w-full mx-auto justify-center">
                    <td v-for="j in this.axisY" :key="j" class="hover:shadow-purple-500/40 m-[1px] 
                        shadow-inner w-[50px] h-[50px] justify-center font-medium text-purple-500  flex items-center"
                        v-on:click="onTdClick({ i, j })"
                        v-bind:get-color="getColor(i - 1)"
                        >
                        {{ this.matrix.filter(x => x.i == i && x.j == j)[0]?.text }}
                        {{ this.matrix[i]?.start }}
                    </td>
                </tr>
            </table> -->
            <table class="w-full">
                <tr v-for="(row, i) in this.matrix" :key="i" class="flex items-center w-full mx-auto justify-center">
                    <td v-for="(point, j) in row" :key="j" @click="handleClick(i, j)" class="hover:shadow-purple-500/40 m-[1px] 
                        shadow-inner w-[50px] h-[50px] justify-center font-medium text-purple-500  flex items-center"
                        :style="{ backgroundColor: point.start ? '#33006F' : '' }">
                        {{ point.text }}
                    </td>
                </tr>
            </table>
        </div>

    </div>
</template>
  
<script>

export default {
    name: 'FindPath',
    data() {
        const matrix = Array.from({ length: this.rows }, (_, i) =>
            Array.from({ length: this.cols }, (_, j) => ({
                i: i + 1,
                j: j + 1,
                start: false,
                target: false,
                text: ' ',
            }))
        );

        return {
            matrix,
            processPoint: 'Point',
            isStartPointSelected: false,
            isTargetPointSelected: false
        };
    },
    props: {
        msg: String,
        rows: Number,
        cols: Number
    },
    mounted() {
        for (let i = 1; i <= this.axisX; i++) {
            for (let j = 1; j <= this.axisY; j++) {
                this.matrix.push({ i, j, start: false, target: false, text: '' })
            }
        }
        console.log(this.matrix);
    },
    methods: {
        handleClick: function handleClick(i, j) {
            if (this.isStartPointSelected && this.isTargetPointSelected) {
                return;
            }

            if (!this.isStartPointSelected && !this.matrix[i][j].target) {
                this.isStartPointSelected = true;
                this.matrix[i][j].text = 'Point';
                this.matrix[i][j].start = true;
            }

            if (this.isStartPointSelected && !this.matrix[i][j].start) {
                this.isTargetPointSelected = true;
                this.matrix[i][j].text = 'Target';
                this.matrix[i][j].target = true;
            }
            // this.processPoint = this.processPoint == 'Point' ? 'Target' : 'Selected';
        },
    },
    
}
</script>
  
  <!-- Add "scoped" attribute to limit CSS to this component only -->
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
  