<template>
    <div class=" mx-auto bg-neutral-600 rounded-xl shadow-md overflow-hidden backdrop-blur-lg">
        <div class=" h-screen rounded-t-xl overflow-hidden bg-gradient-to-r from-[#2b4162] to-[#12100e] ">
            <div class="w-full bg-transparent absolute top-6">
                <div class="d-flex flex-row items-center" style="display: flex !important;">
                    <div class="p-2">
                        <Select v-model="selectedAlgorithm" :options="algorithms" optionLabel="name"
                            placeholder="Select a City" checkmark :highlightOnSelect="false" class="w-full md:w-56" />
                    </div>
                    <div class="p-2 w-[200px] self-baseline ">
                        <span class="d-flex text-white">
                            Bar Count: {{ this.renderingCount }}
                        </span>
                        <Slider class="w-full" v-model="this.renderingCount" max=30
                            v-on:value-change="shuffleArray()" />
                    </div>
                    <div class="p-2 w-[200px] self-baseline ">
                        <span class="d-flex text-white">
                            Speed: {{ this.speed }}%
                        </span>
                        <Slider class="w-full" v-model="this.speed" min=10 max=100 />
                    </div>
                    <div class="p-2">
                        <Button label="Start" v-on:click="sort()" />
                    </div>
                    <div class="mt-4 text-lg text-white">
                        Stopwatch: {{ formattedTime }}
                    </div>
                </div>

                <!-- <button
                    class=" backdrop-blur-lg h-11 w-36 justify-center m-[10px] inline-flex items-center px-6 py-3 text-white bg-transparent border-2 rounded-md hover:bg-gray-200 hover:text-gray-600"
                    @click="bubbleSort()">
                    Bubble Sort
                </button>
                <button
                    class="h-11 w-36 justify-center m-[10px] inline-flex items-center px-6 py-3 text-white bg-transparent border-2 rounded-md hover:bg-gray-200 hover:text-gray-600"
                    @click="insertionSort()">
                    insertion Sort
                </button> -->
            </div>
            <div class="h-screen p-10 flex flex-row justify-center  text-white items-end " id="main">
                <div v-for="(item, i) in this.randomNumberArray" :key="item">
                    <div class="p-2  bg-card/30 border border-white/10 ">
                        <div class="flex items-end justify-center gap-1 h-[350px] overflow-x-auto">
                            <div class="flex flex-col items-center gap-2 ">
                                <div :class="this.numberBgColorArray[i]"
                                    class="relative rounded-t-lg transition-all duration-300 min-w-[8px] max-w-[40px] flex-1"
                                    :style="{ height: `${(item * 10) + 20}px`, minHeight: `${(item * 10) + 20}px` }">
                                    <!-- <div :v-if="this.isComparing"
                                    class="absolute inset-0 rounded-t-lg bg-sorting-warning/20 blur-sm -z-10" /> -->
                                </div>

                                <span class="text-xs text-muted-foreground font-mono min-h-[16px]">
                                    {{ item }}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import Select from 'primevue/select'
import Slider from 'primevue/slider'
import Button from 'primevue/button'
export default {
    name: 'ArraySort',
    components: {
        Select,
        Slider,
        Button
    },
    data() {
        return {
            algorithms: [
                { name: 'Bubble Sort - O(n^2)' },
                { name: 'Insertion Sort - O(n^2)' },
                { name: 'Selection Sort - O(n^2)' },
                { name: 'Quick Sort - O(n log n)' },
                { name: 'Merge Sort - O(n log n)' }
            ],
            selectedAlgorithm: { name: 'Bubble Sort - O(n^2)' },
            renderingCount: 10,
            speed: 50,
            randomNumberArray: [],
            numberBgColorArray: [],
            colWidth: 22,
            bgColor: "bg-gradient-accent",
            isComparing: -1,
            isSorted: -1,
            isActive: -1,
            isProcessing: false,
            stopwatchInterval: null,
            elapsedSeconds: 0,
        };
    },

    computed: {
        formattedTime() {
            const minutes = Math.floor(this.elapsedSeconds / 60000).toString().padStart(2, '0');
            const seconds = Math.floor((this.elapsedSeconds % 60000) / 1000).toString().padStart(2, '0');
            const milliseconds = Math.floor((this.elapsedSeconds % 1000) / 10).toString().padStart(2, '0'); // Two-digit ms
            return `${minutes}:${seconds}:${milliseconds}`;
        },
    },

    mounted() {
        this.shuffleArray();
        var width = document.getElementById('main')
        const rect = width.getBoundingClientRect();
        console.log("Width: " + rect.width + "px");
    },
    methods: {
        async sort() {
            if (this.isProcessing) return;
            this.isProcessing = true;
            this.elapsedSeconds = 0;

            this.stopwatchInterval = setInterval(() => {
                this.elapsedSeconds += 10;
            }, 10);
            switch (this.selectedAlgorithm.name) {
                case 'Bubble Sort - O(n^2)':
                    await this.bubbleSort();
                    clearInterval(this.stopwatchInterval);
                    this.isProcessing = false;
                    break;
                case 'Insertion Sort - O(n^2)':
                    await this.insertionSort();
                    clearInterval(this.stopwatchInterval);
                    this.isProcessing = false;
                    break;
                case 'Selection Sort - O(n^2)':
                    await this.selectionSort();
                    clearInterval(this.stopwatchInterval);
                    this.isProcessing = false;
                    break;
                case 'Quick Sort - O(n log n)':
                    await this.quickSort(this.randomNumberArray);
                    clearInterval(this.stopwatchInterval);
                    this.isProcessing = false;
                    break;
                case 'Merge Sort - O(n log n)':
                    await this.mergeSort(this.randomNumberArray, 0, this.randomNumberArray.length - 1);
                    clearInterval(this.stopwatchInterval);
                    this.isProcessing = false;
                    break;

                default:
                    break;
            }
        },
        getCorrectColor() {
            if (this.isSorted) return "bg-sorting-success";
            if (this.isComparing) return "bg-sorting-warning";
            return "bg-gradient-accent";
        },
        getBarClasses() {
            let classes = `
                relative rounded-t-lg transition-all duration-300 min-w-[8px] max-w-[40px] flex-1
                ${this.getCorrectColor()}
                ${this.isComparing ? "animate-pulse-glow" : ""}
                ${this.isActive ? "hover:brightness-110" : ""}
                `;
            return classes.trim().replace(/\s+/g, ' ');
        },
        shuffleArray() {
            const array = Array.from({ length: this.renderingCount }, (v, k) => k + 1);
            this.numberBgColorArray = Array.from({ length: this.renderingCount }, () => this.bgColor)
            this.randomNumberArray = array.sort(() => Math.random() - 0.5);
            console.log(this.randomNumberArray)
            console.log(this.numberBgColorArray)
        },
        getThePaddingBasedOnTheNumbers() {
            return this.renderingCount > 30 ? 'p-0.5' : 'p-2'
        },

        async bubbleSort() {

            for (let i = 0; i < this.randomNumberArray.length - 1; i++) {
                let swapped = false;

                for (let j = 0; j < this.randomNumberArray.length - 1 - i; j++) {
                    // Highlight comparing elements
                    this.numberBgColorArray = this.numberBgColorArray.map(() => this.bgColor);
                    this.numberBgColorArray[j] = "bg-sorting-warning animate-pulse-glow";
                    this.numberBgColorArray[j + 1] = "bg-sorting-warning animate-pulse-glow";

                    await this.sleep(this.speed * 6);

                    if (this.randomNumberArray[j] > this.randomNumberArray[j + 1]) {
                        // Swap
                        [this.randomNumberArray[j], this.randomNumberArray[j + 1]] =
                            [this.randomNumberArray[j + 1], this.randomNumberArray[j]];
                        swapped = true;
                    }

                    await this.sleep(this.speed * 6);
                }

                // Mark last sorted element (optional)
                this.numberBgColorArray[this.randomNumberArray.length - 1 - i] = "bg-sorting-success";

                if (!swapped) {
                    // Everything is sorted early
                    this.numberBgColorArray = this.numberBgColorArray.map(() => "bg-sorting-success");
                    break;
                }
            }
        },

        sleep(ms) {
            return new Promise(resolve => setTimeout(resolve, ms));
        },

        async insertionSort() {
            for (let i = 1; i < this.randomNumberArray.length; i++) {
                var j = i;
                while (j > 0) {
                    this.numberBgColorArray = this.numberBgColorArray.map(() => this.bgColor);
                    this.numberBgColorArray[j] = "bg-sorting-warning animate-pulse-glow";
                    this.numberBgColorArray[j - 1] = "bg-sorting-warning animate-pulse-glow";

                    await this.sleep(this.speed * 6);

                    if (this.randomNumberArray[j - 1] > this.randomNumberArray[j]) {
                        [this.randomNumberArray[j], this.randomNumberArray[j - 1]] =
                            [this.randomNumberArray[j - 1], this.randomNumberArray[j]];
                        j--;
                    }
                    else {
                        break;
                    }

                    await this.sleep(this.speed * 6);
                }
                await this.sleep(this.speed * 6);
            }
            this.numberBgColorArray = this.numberBgColorArray.map(() => "bg-sorting-success");
        },

        async selectionSort() {
            for (let i = 0; i < this.randomNumberArray.length; i++) {
                for (let j = i; j < this.randomNumberArray.length; j++) {
                    this.numberBgColorArray = this.numberBgColorArray.map(() => this.bgColor);
                    this.numberBgColorArray[i] = "bg-sorting-warning animate-pulse-glow";
                    this.numberBgColorArray[j] = "bg-sorting-warning animate-pulse-glow";
                    await this.sleep(this.speed * 6);

                    if (this.randomNumberArray[i] > this.randomNumberArray[j]) {
                        [this.randomNumberArray[i], this.randomNumberArray[j]] =
                            [this.randomNumberArray[j], this.randomNumberArray[i]];
                    }
                }
                await this.sleep(this.speed * 6);
            }
            this.numberBgColorArray = this.numberBgColorArray.map(() => "bg-sorting-success");
        },

        async mergeSortWithIndex(arr, low, high) {
            if (arr.length <= 1) return arr;

            var mid = Math.floor((low + high) / 2);
            var L = this.mergeSortWithIndex(arr, low, mid);
            var R = this.mergeSortWithIndex(arr, mid, high);

            var l_len = L.left - L.right; // return the indexes
            var r_len = R.left - R.right;
            var l = 0, r = 0, i = 0;
            var swapped = [];


            // while (l < l_len && r < r_len) {

            //     this.numberBgColorArray[this.randomNumberArray.indexOf(L[l])] = 'bg-sorting-warning animate-pulse-glow'
            //     this.numberBgColorArray[this.randomNumberArray.indexOf(R[r])] = 'bg-sorting-warning animate-pulse-glow'
            //     await this.sleep(this.speed * 6);

            //     if (L[l] > R[r]) {
            //         swapped[i] = R[r]
            //         r += 1;
            //     }
            //     else {
            //         resulted_arr[i] = L[l]
            //         l += 1;
            //     }
            //     i += 1;
            // }

            // this.numberBgColorArray = this.numberBgColorArray.map(() => this.bgColor);
            // await this.sleep(this.speed * 6);

            // // if any array has some element left then we have to add it at the end of the array

            // while (l < l_len) {
            //     this.numberBgColorArray[this.randomNumberArray.indexOf(L[l])] = 'bg-sorting-warning animate-pulse-glow'
            //     await this.sleep(this.speed * 6);
            //     resulted_arr[i] = L[l]
            //     l += 1;
            //     i += 1;
            // }

            // while (r < r_len) {
            //     this.numberBgColorArray[this.randomNumberArray.indexOf(R[r])] = 'bg-sorting-warning animate-pulse-glow'
            //     await this.sleep(this.speed * 6);
            //     resulted_arr[i] = R[r]
            //     r += 1;
            //     i += 1;
            // }
        },

        async mergeSort(arr, startIndex = 0) {
            if (arr.length <= 1) return arr;

            const mid = Math.floor(arr.length / 2);

            // Recursively sort the left and right halves
            const left = await this.mergeSort(arr.slice(0, mid), startIndex);
            const right = await this.mergeSort(arr.slice(mid), startIndex + mid);

            let i = 0, l = 0, r = 0;
            this.numberBgColorArray = this.numberBgColorArray.map(() => this.bgColor);
            await this.sleep(this.speed * 6);

            left.forEach(x => {
                this.numberBgColorArray[this.randomNumberArray.indexOf(x)] = 'bg-sorting-first-half animate-pulse-glow'
            })

            right.forEach(x => {
                this.numberBgColorArray[this.randomNumberArray.indexOf(x)] = 'bg-sorting-second-half animate-pulse-glow'
            })
            await this.sleep(this.speed * 6);

            while (l < left.length && r < right.length) {
                const leftVal = left[l];
                const rightVal = right[r];
                const writeIndex = startIndex + i;

                const leftIndex = this.randomNumberArray.indexOf(leftVal);
                const rightIndex = this.randomNumberArray.indexOf(rightVal);
                this.numberBgColorArray[leftIndex] = 'bg-sorting-warning animate-pulse-glow';
                this.numberBgColorArray[rightIndex] = 'bg-sorting-warning animate-pulse-glow';
                await this.sleep(this.speed * 6)


                if (leftVal <= rightVal) {
                    this.randomNumberArray[writeIndex] = leftVal;
                    l++;
                }
                else {
                    this.randomNumberArray[writeIndex] = rightVal;
                    r++;
                }
                this.numberBgColorArray[writeIndex] = 'bg-sorting-success animate-pulse-glow';
                await this.sleep(this.speed * 6);

                i++;
            }

            this.numberBgColorArray = this.numberBgColorArray.map(() => this.bgColor);
            await this.sleep(this.speed * 6);

            while (l < left.length) {
                const val = left[l++];
                const writeIndex = startIndex + i;
                this.randomNumberArray[writeIndex] = val;
                this.numberBgColorArray[writeIndex] = 'bg-sorting-success animate-pulse-glow';
                await this.sleep(this.speed * 6);
                i++;
            }

            while (r < right.length) {
                const val = right[r++];
                const writeIndex = startIndex + i;
                this.randomNumberArray[writeIndex] = val;
                this.numberBgColorArray[writeIndex] = 'bg-sorting-success animate-pulse-glow';
                await this.sleep(this.speed * 6);
                i++;
            }
            return this.randomNumberArray.slice(startIndex, startIndex + left.length + right.length);
        },

        async mergeArray(L, R) {
            // its already sorted it has one element only
            // the the smallest one from l or R
            var l_len = L.length
            var r_len = R.length
            var l = 0;
            var r = 0;
            var i = 0;
            var resulted_arr = [];
            console.log("L :", L)
            console.log("R :", R)

            while (l < l_len && r < r_len) {
                if (L[l] > R[r]) {
                    resulted_arr[i] = R[r]
                    r += 1;
                }
                else {
                    resulted_arr[i] = L[l]
                    l += 1;
                }
                i += 1;
            }

            // if any array has some element left then we have to add it at the end of the array

            while (l < l_len) {
                resulted_arr[i] = L[l]
                l += 1;
                i += 1;
            }

            while (r < r_len) {
                resulted_arr[i] = R[r]
                r += 1;
                i += 1;
            }

            return resulted_arr;
        },

        async quickSort(arr, low = 0, high = this.randomNumberArray.length - 1) {
            if (low < high) {
                var pivot = this.medianOfThree(arr, low, high);
                // this.numberBgColorArray = this.numberBgColorArray.map(() => this.bgColor);

                [arr[low], arr[pivot]] =
                    [arr[pivot], arr[low]]

                var partitionIndex = await this.HoraePartition(arr, low, high);

                await this.quickSort(arr, low, partitionIndex)
                await this.quickSort(arr, partitionIndex + 1, high)
                console.log(arr);
            }
            this.numberBgColorArray = this.numberBgColorArray.map(() => "bg-sorting-success");

            // after spliting it will be sorted only Left + Pivot + right

        },

        async HoraePartition(arr, low, high) {
            this.numberBgColorArray = this.numberBgColorArray.map(() => this.bgColor);
            var pivot = arr[low];
            var i = low - 1;
            var j = high + 1;

            this.numberBgColorArray[pivot] = "bg-sorting-error animate-pulse-glow";
            // eslint-disable-next-line no-constant-condition
            while (true) {
                do {
                    i++;
                } while (arr[i] < pivot) {
                    await this.sleep(this.speed * 6);
                    if (i != pivot) {
                        this.numberBgColorArray[i] = "bg-sorting-warning animate-pulse-glow";
                    }
                }

                do {
                    j--;
                } while (arr[j] > pivot) {
                    await this.sleep(this.speed * 6);
                    if (i != pivot) {
                        this.numberBgColorArray[i] = "bg-sorting-warning animate-pulse-glow";
                    }
                }

                await this.sleep(this.speed * 6);

                if (i >= j) return j;

                [arr[i], arr[j]] = [arr[j], arr[i]];
            }
        },

        medianOfThree(arr, low, high) {
            var mid = Math.floor((low + high) / 2);
            var a = arr[low]
            var b = arr[mid]
            var c = arr[high]

            if ((a - b) * (c - a) >= 0) return low;
            if ((b - a) * (c - b) >= 0) return mid;
            return high;
        }
    },

}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>
.filter-shadow {
    filter: drop-shadow(0px 0px 5px yellow);
}

.border-custome {
    border: 1px solid ghostwhite;
}

.left-45 {
    left: 45%;
}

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