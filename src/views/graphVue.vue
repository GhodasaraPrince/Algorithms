<template>
  <div class=" mx-auto bg-neutral-600 rounded-xl shadow-md overflow-hidden">
    <div
      class="fixed top-4 left-1/2 -translate-x-1/2 text-white  bg-transparent border border-gray-300 rounded-full shadow-md flex items-center p-3 space-x-1 z-50">
      <button v-for="(tool, index) in tools" :key="index" @click="currentAction = tool.name" :class="[
        'p-2 rounded-full transition-all duration-200 group',
        currentAction === tool.name && tool.type != 'btn'
          ? 'bg-[#e0c5fb] stroke-purple-400'
          : 'hover:bg-[#e0c5fb] hover:stroke-purple-400'
      ]">
        <component v-if="tool.type == 'icon'" :is="tool.icon" class="w-4 h-4" :class="[
          'w-4 h-4 ',
          currentAction === tool.name
            ? 'bg-[#e0c5fb] stroke-purple-800'
            : 'hover:bg-[#e0c5fb] group-hover:stroke-purple-800'
        ]" />
        <component v-if="tool.type == 'btn'" :is="tool.icon" @click="tool.click()"
          class="w-4 h-4 hover:bg-[#e0c5fb] group-hover:stroke-purple-800">
        </component>
      </button>
      {{ currentAction }}
      <!-- <Divider class="text-white bg-white" layout="vertical" /> -->
      <!-- <div>
        <button @click="this.init()">Reset</button>
      </div> -->
    </div>
    <div
      class="h-screen rounded-t-xl overflow-hidden bg-gradient-to-r from-[#2b4162] to-[#12100e] p-10 flex flex-row justify-center items-center">
      <div class=" flex flex-col justify-center">
        <svg class="custom-svg" :width="width" :height="height" xmlns="http://www.w3.org/2000/svg"
          xmlns:xlink="http://www.w3.org/1999/xlink" xml:space="preserve" @click="handleClick" ref="mySvg"
          style="shape-rendering:geometricPrecision; text-rendering:geometricPrecision; image-rendering:optimizeQuality; fill-rule:evenodd; clip-rule:evenodd"
          viewBox="0 0 500 500">
          <line v-for="edge in edges" :key="'edge' + edge" :x1="edge.coordinate.x1" :y1="edge.coordinate.y1"
            :x2="edge.coordinate.x2" :y2="edge.coordinate.y2" :stroke="edge.color" stroke-width="2px" />
          <g>
            <text v-for="(edge, index) in edges" :key="'text' + edge.parent + '-' + edge.child"
              :x="(edge.coordinate.x1 + edge.coordinate.x2) / 2" :y="(edge.coordinate.y1 + edge.coordinate.y2) / 2 - 5"
              text-anchor="middle" fill="white" font-size="14px" @click="handleEdgeClick($event, index)">
              {{ edge.value }}
            </text>
          </g>

          <g v-for="(node, index) in adjacencyList" :key="index">
            <g class="shadow" v-on:click="handleNodeClick(node, $event)">
              <circle :cx="node.coordinate.x" :cy="node.coordinate.y" r="20" fill="transparent"
                v-bind:stroke="node.whichNode == 'Start' ? 'coral' : node.whichNode == 'Visited' ? 'darkcyan' : 'white'"
                stroke-width="2px">
              </circle>
              <text id="one" :x="node.coordinate.x" :y="node.coordinate.y" text-anchor="middle" stroke="#51c5cf"
                stroke-width="2px" dy=".3em">{{ node.nodeValue }}
              </text>
            </g>
          </g>
        </svg>
      </div>
      <div class="w-1/2 flex justify-center">
        <SelectButton v-if="currentAction == 'play'" v-model="algoAction" :options="algoOptions" />
        <Button v-if="currentAction == 'play'" label="Start" @click="play" />
        <div class="w-1/2">
          <InputNumber v-if="isWeightChanged" v-model="weightValue" @change="weightChangeOfEdge()" inputId="minmax" :min="0" :max="10" fluid />
        </div>
      </div>
    </div>

  </div>
</template>

<script>
import Divider from 'primevue/divider';
import SelectButton from 'primevue/selectbutton';
import Button from 'primevue/button';
import InputNumber from 'primevue/inputnumber'
import {
  CirclePlus,
  ChevronsLeftRightEllipsis,
  Hand,
  Play,
  RotateCcw, Plus, Minus
  // MousePointer,
  // Square,
  // RectangleHorizontal,
  // Diamond,
  // Circle,
  // ArrowRight,
  // Minus,
  // Pencil,
  // Type,
  // Image,
  // Eraser,
  // Layout,

} from 'lucide-vue-next';

export default {
  name: 'graphVue',
  components: {
    CirclePlus,
    ChevronsLeftRightEllipsis,
    Hand,
    Play,
    RotateCcw,
    SelectButton,
    Button,
    InputNumber,  Plus, Minus,
    // Square,
    // RectangleHorizontal,
    // Diamond,
    // Circle,
    // ArrowRight,
    // Minus,
    // Pencil,
    // Type,
    // Image,
    // Eraser,
    // Layout,
    Divider
  },
  data() {
    return {
      visitedLines: [],
      adjacencyList: [],
      edges: [],
      // adjacencyList: { "A":{ value:["B", "C"], selected: false } , "B": { value: ["A", "C"], selected: false}, "C": { value: ["B"], selected: false} },
      width: 500,
      height: 500,
      newNode: '',
      newStartNode: '',
      newEndNode: '',
      clientX: '',
      clientY: '',
      intersectionPoints: [],
      selectedNode: [],
      visitedNodes: new Set(),
      tools: [
        { name: 'add', icon: CirclePlus, type: 'icon' },
        { name: 'connect', icon: ChevronsLeftRightEllipsis, type: 'icon' },
        { name: 'play', icon: Play, type: 'icon' },
        { name: 'reset', icon: RotateCcw, type: 'btn', click: this.reset },

        // { name: 'square', icon: Square, type: 'icon' },
        // { name: 'rectangle', icon: RectangleHorizontal, type: 'icon' },
        // { name: 'diamond', icon: Diamond, type: 'icon' },
        // { name: 'circle', icon: Circle, type: 'icon' },
        // { name: 'arrow', icon: ArrowRight, type: 'icon' },
        // { name: 'line', icon: Minus, type: 'icon' },
        // { name: 'draw', icon: Pencil, type: 'icon' },
        // { name: 'text', icon: Type, type: 'icon' },
        // { name: 'image', icon: Image, type: 'icon' },
        // { name: 'eraser', icon: Eraser, type: 'icon' },
        // { name: 'layers', icon: Layout, type: 'icon' }
        // { name: 'reset', icon: null, type: 'btn', click: () => this.init() }
      ],
      // actionsBtns:
      currentAction: 'add',
      connectingNodes: [],
      algoAction: 'Triversal',
      algoOptions: [
        'Triversal',
        'Shortest Path'
      ],
      selectedEdgeIndex: -1,
      weightValue: 0,
      isWeightChanged: false
    }
  },
  mounted() {
    this.init();
    this.showAdjacencyList = JSON.stringify(this.adjacencyList, undefined, 1)
  },
  watch: {
    showAdjacencyList(newVal, prev) {
      try {
        this.adjacencyList = JSON.parse(newVal)
      } catch (error) {
        this.adjacencyList = JSON.parse(prev)
      }

    },
    weightValue(current, prev){
      this.weightChangeOfEdge()
    }
  },
  methods: {
    reset() {
      this.init();
      this.currentAction = 'add'
    },
    init() {
      this.adjacencyList = [{
        nodeValue: 0,
        value: [1],
        coordinate: {
          x: 400,
          y: 250
        },
        whichNode: ''
      },
      {
        nodeValue: 1,
        value: [0],
        coordinate: {
          x: 100,
          y: 250
        },
        whichNode: ''
      }]
      this.edges = [{
        parent: 0,
        child: 1,
        value: 1,
        coordinate: { x1: 380, y1: 250, x2: 120, y2: 250 },
        color: '#FAF9F6'
      }]
    },

    createSVGPoint(event) {
      const svg = this.$refs.mySvg;
      const point = svg.createSVGPoint();
      point.x = event.clientX;
      point.y = event.clientY;
      const svgPoint = point.matrixTransform(svg.getScreenCTM().inverse());
      return svgPoint
    },

    handleClick(event) {
      switch (this.currentAction) {
        case 'add':
          this.createNode(event);
          break;
        default:
          break;
      }
    },

    weightChangeOfEdge() {
      if (this.selectedEdgeIndex >= 0) {
        this.edges[this.selectedEdgeIndex].value = this.weightValue
      }
      this.weightValue = 0;
      this.selectedEdgeIndex = -1
      this.isWeightChanged = false;
    },

    handleEdgeClick(e, index) {
      this.selectedEdgeIndex = index;
      this.isWeightChanged = true;
      e.stopPropagation();
    },

    play() {
      if (this.selectedNode.length < 1) {
        this.$toast.open({
          message: 'Please select a node.',
          type: 'info',
        });
        return;
      }
      this.visitedNodes = new Set();
      this.trivarsal(this.selectedNode[0]);
    },

    handleNodeClick(node, event) {
      switch (this.currentAction) {
        case 'connect':
          this.connectNodes(node, event)
          break;
        case 'play':
          this.selectedNode = [];
          node.whichNode = 'Start'
          this.selectedNode.push(node)
          break;
        default:
          break;
      }
    },

    connectNodes(node, event) {
      this.connectingNodes.push(node);
      if (this.connectingNodes.length <= 1) {
        node.whichNode = 'Start'
        // this.$toast.open({
        //   message: 'Please select nodes to connect.',
        //   type: 'info',
        // });
        event.stopPropagation();
        return;
      }

      if (this.connectingNodes.length == 2) {
        const selectedPoint = this.connectingNodes[0];
        const targetPoint = this.connectingNodes[1];

        if (selectedPoint.value.find(x => x == targetPoint.nodeValue)) {
          this.adjacencyList.find(z => z === selectedPoint).whichNode = ''
          this.connectingNodes = [];
          return;
        }
        const coordinates = this.findIntersectionPoints(
          selectedPoint.coordinate.x,
          selectedPoint.coordinate.y,
          targetPoint.coordinate.x,
          targetPoint.coordinate.y)

        this.edges.push({
          parent: this.newStartNode,
          child: this.newEndNode,
          value: 1,
          coordinate: {
            x1: coordinates.x1,
            x2: coordinates.x2,
            y1: coordinates.y1,
            y2: coordinates.y2
          },
          color: "White"
        })
        var y = this.adjacencyList.find(z => z === selectedPoint)
        y.whichNode = ''
        var x = this.adjacencyList.find(p => p === targetPoint);

        x.value.push(y.nodeValue)
        y.value.push(x.nodeValue)
        this.connectingNodes = [];

      }
    },
    createNode() {
      var svgPoint = this.createSVGPoint(event);
      this.resetSelections()
      this.adjacencyList.push({
        nodeValue: this.adjacencyList.length,
        value: [],
        coordinate: {
          x: svgPoint.x,
          y: svgPoint.y
        },
        whichNode: ''
      });
    },
    resetSelections() {
      this.adjacencyList.filter((x) => { x.whichNode = '' });
    },
    onSelectNode(node, event) {
      if (this.selectedNode.length > 2) {
        this.$toast.open({
          message: 'Max selection of node is 2',
          type: 'info',
        });
        event.stopPropagation();
        return;
      }
      if (node.whichNode == "Start") {
        this.$toast.open({
          message: 'Its starting node',
          type: 'info',
        });
        event.stopPropagation();
        return;
      }
      if (this.selectedNode.length > 0) {
        node.whichNode = "End"
        this.selectedNode.push(node);
        event.stopPropagation();
        return
      }
      node.whichNode = "Start"
      this.selectedNode.push(node);
      this.handleClick()
      event.stopPropagation();
      return
    },
    selectAlgo(algoName) {
      switch (algoName) {
        case 'Trivarsal':
          this.visitedNodes = new Set();
          this.trivarsal(this.selectedNode[0]);
          console.log(this.visitedNodes)
          break;
        case 'ShortestPath':
          this.visitedNodes = new Set([this.selectedNode[0].nodeValue]);
          var distance = this.findShortestPath(this.selectedNode[0], this.selectedNode[1]);
          console.log(this.visitedNodes);
          if (distance < 0) {
            this.$toast.open({
              message: 'No Path Found',
              type: 'info',
            });
          }
          else {
            this.$toast.open({
              message: `Path Found. Distance - ${distance}`,
              type: 'info',
            });
          }
          console.log(this.visitedNodes)
          break;

        default:
          break;
      }
    },
    findShortestPath(start, end) {
      const queue = [[start.nodeValue, 0]]
      while (queue.length > 0) {
        const [current, distance] = queue.shift();
        if (current === end.nodeValue) {
          return distance;
        }
        const neightbour = this.adjacencyList.filter(x => x.nodeValue == current);
        if (neightbour.length > 0) {
          neightbour[0].value.forEach((x) => {
            setTimeout(() => {
              if (!this.visitedNodes.has(x)) {
                this.visitedNodes.add(x);
                queue.push([x, distance + 1]);
                const edge = this.edges.filter(z => z.parent == current && z.child == x);
                if (edge.length > 0) {
                  edge[0].color = "green";
                }
              }
            }, (distance + 1) * 500);
          })
        }
        else {
          return -1;
        }
      }
      return -1;
    },
    trivarsal(current) {
      this.visitedNodes.add(current.nodeValue);
      current.whichNode = 'Visited';
      current.value.forEach((ele, i) => {
        if (!this.visitedNodes.has(ele)) {
          const next = this.adjacencyList.filter(x => x.nodeValue == ele)[0];
          setTimeout(() => {
            this.trivarsal(next);
          }, (i + 1) * 500);
        }
      });
    },
    removeEdge(node, neighborIndex) {
      if (neighborIndex > -1) { // only splice array when item is found
        this.adjacencyList[node].value.splice(neighborIndex, 1); // 2nd parameter means remove one item only
      }
    },
    // connectNodes() {
    //   if (this.newStartNode.length != 1) {
    //     this.$toast.open({
    //       message: 'Node Length should be 1.',
    //       type: 'info',
    //     });
    //     return;
    //   }
    //   this.newStartNode = parseInt(this.newStartNode);
    //   this.newEndNode = parseInt(this.newEndNode)
    //   const selectedPoint = this.adjacencyList.filter(x => x.nodeValue == this.newStartNode);
    //   const tagetPoint = this.adjacencyList.filter(x => x.nodeValue == this.newEndNode)

    //   if (!(selectedPoint.length > 0 && tagetPoint.length > 0)) {
    //     this.$toast.open({
    //       message: 'Node Not Found.',
    //       type: 'info',
    //     });
    //     return;
    //   }
    //   const coordinates = this.findIntersectionPoints(
    //     selectedPoint[0].coordinate.x,
    //     selectedPoint[0].coordinate.y,
    //     tagetPoint[0].coordinate.x,
    //     tagetPoint[0].coordinate.y)

    //   this.edges.push({
    //     parent: this.newStartNode,
    //     child: this.newEndNode,
    //     coordinate: {
    //       x1: coordinates.x1,
    //       x2: coordinates.x2,
    //       y1: coordinates.y1,
    //       y2: coordinates.y2
    //     },
    //     color: "White"
    //   })

    //   selectedPoint[0].value.push(parseInt(this.newEndNode));
    //   tagetPoint[0].value.push(parseInt(this.newStartNode))
    //   this.newStartNode = '';
    //   this.newEndNode = '';

    // },


    findIntersectionPoints(x1, y1, x2, y2) {
      const dx = x2 - x1;
      const dy = y2 - y1;
      const theta = Math.atan2(dy, dx);
      const offset = 12;
      const x1_new = x1 + offset * Math.cos(theta) * (Math.PI / 2);
      const y1_new = y1 + offset * Math.sin(theta) * (Math.PI / 2);
      const x2_new = x2 - offset * Math.cos(theta) * (Math.PI / 2);
      const y2_new = y2 - offset * Math.sin(theta) * (Math.PI / 2);
      return { x1: x1_new, y1: y1_new, x2: x2_new, y2: y2_new };
    },

    getNodePosition(index, ele) {
      const angle = (index / Object.keys(this.adjacencyList).length) * 2 * Math.PI;
      let x = this.width / 2 + 150 * Math.cos(angle);
      let y = this.height / 2 + 150 * Math.sin(angle);
      if (ele == 'Line') {
        if (x > 180) {
          x = x - 20
        }
        else if (x < 180) {
          x = x + 20;
        }
      }
      return { x, y };
    },
  },
};
</script>

<style scoped>
button {
  transition: background-color 0.2s, color 0.2s;
}

#settings-icon {
  position: fixed;
  top: 50%;
  right: 0;
  transform: translateY(-50%);
  background-color: #ccc;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  user-select: none;
}

#settings-menu {
  position: fixed;
  top: 50%;
  right: 50px;
  transform: translateY(-50%);
  background-color: #fff;
  border: 1px solid #ccc;
  padding: 10px;
  display: none;
}

#settings-menu.open {
  display: block;
}

.option {
  margin-bottom: 5px;
  cursor: pointer;
}

.shadow:hover {
  -webkit-filter: drop-shadow(3px 3px 8px rgba(248, 196, 85, 0.681));
  filter: drop-shadow(3px 3px 8px rgba(248, 196, 85, 0.681));
  /* Similar syntax to box-shadow */
}

.custom-svg {
  border: 1px solid #ccc;
}
</style>