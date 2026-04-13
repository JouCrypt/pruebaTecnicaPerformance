/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 397.0, "minX": 0.0, "maxY": 1452.0, "series": [{"data": [[0.0, 397.0], [0.1, 402.0], [0.2, 403.0], [0.3, 404.0], [0.4, 404.0], [0.5, 405.0], [0.6, 406.0], [0.7, 406.0], [0.8, 406.0], [0.9, 407.0], [1.0, 408.0], [1.1, 408.0], [1.2, 408.0], [1.3, 408.0], [1.4, 408.0], [1.5, 409.0], [1.6, 409.0], [1.7, 409.0], [1.8, 410.0], [1.9, 410.0], [2.0, 411.0], [2.1, 411.0], [2.2, 412.0], [2.3, 412.0], [2.4, 413.0], [2.5, 413.0], [2.6, 413.0], [2.7, 413.0], [2.8, 413.0], [2.9, 413.0], [3.0, 414.0], [3.1, 414.0], [3.2, 414.0], [3.3, 414.0], [3.4, 415.0], [3.5, 415.0], [3.6, 415.0], [3.7, 415.0], [3.8, 415.0], [3.9, 415.0], [4.0, 416.0], [4.1, 416.0], [4.2, 416.0], [4.3, 417.0], [4.4, 417.0], [4.5, 417.0], [4.6, 417.0], [4.7, 417.0], [4.8, 417.0], [4.9, 418.0], [5.0, 418.0], [5.1, 418.0], [5.2, 418.0], [5.3, 418.0], [5.4, 418.0], [5.5, 418.0], [5.6, 419.0], [5.7, 419.0], [5.8, 419.0], [5.9, 419.0], [6.0, 419.0], [6.1, 419.0], [6.2, 420.0], [6.3, 420.0], [6.4, 420.0], [6.5, 420.0], [6.6, 420.0], [6.7, 420.0], [6.8, 421.0], [6.9, 421.0], [7.0, 421.0], [7.1, 421.0], [7.2, 421.0], [7.3, 421.0], [7.4, 421.0], [7.5, 421.0], [7.6, 422.0], [7.7, 422.0], [7.8, 422.0], [7.9, 422.0], [8.0, 422.0], [8.1, 422.0], [8.2, 423.0], [8.3, 423.0], [8.4, 423.0], [8.5, 423.0], [8.6, 423.0], [8.7, 423.0], [8.8, 424.0], [8.9, 424.0], [9.0, 424.0], [9.1, 425.0], [9.2, 425.0], [9.3, 425.0], [9.4, 425.0], [9.5, 425.0], [9.6, 426.0], [9.7, 426.0], [9.8, 426.0], [9.9, 426.0], [10.0, 426.0], [10.1, 426.0], [10.2, 426.0], [10.3, 426.0], [10.4, 427.0], [10.5, 427.0], [10.6, 427.0], [10.7, 427.0], [10.8, 427.0], [10.9, 427.0], [11.0, 427.0], [11.1, 427.0], [11.2, 428.0], [11.3, 428.0], [11.4, 428.0], [11.5, 429.0], [11.6, 429.0], [11.7, 429.0], [11.8, 429.0], [11.9, 429.0], [12.0, 429.0], [12.1, 430.0], [12.2, 430.0], [12.3, 430.0], [12.4, 431.0], [12.5, 431.0], [12.6, 431.0], [12.7, 431.0], [12.8, 432.0], [12.9, 432.0], [13.0, 432.0], [13.1, 432.0], [13.2, 432.0], [13.3, 433.0], [13.4, 433.0], [13.5, 433.0], [13.6, 433.0], [13.7, 433.0], [13.8, 433.0], [13.9, 433.0], [14.0, 433.0], [14.1, 433.0], [14.2, 433.0], [14.3, 433.0], [14.4, 433.0], [14.5, 433.0], [14.6, 433.0], [14.7, 434.0], [14.8, 434.0], [14.9, 434.0], [15.0, 434.0], [15.1, 434.0], [15.2, 434.0], [15.3, 434.0], [15.4, 434.0], [15.5, 434.0], [15.6, 434.0], [15.7, 434.0], [15.8, 434.0], [15.9, 434.0], [16.0, 434.0], [16.1, 434.0], [16.2, 434.0], [16.3, 434.0], [16.4, 435.0], [16.5, 435.0], [16.6, 435.0], [16.7, 435.0], [16.8, 435.0], [16.9, 435.0], [17.0, 435.0], [17.1, 435.0], [17.2, 435.0], [17.3, 435.0], [17.4, 435.0], [17.5, 435.0], [17.6, 435.0], [17.7, 435.0], [17.8, 435.0], [17.9, 435.0], [18.0, 435.0], [18.1, 435.0], [18.2, 435.0], [18.3, 435.0], [18.4, 436.0], [18.5, 436.0], [18.6, 436.0], [18.7, 436.0], [18.8, 436.0], [18.9, 436.0], [19.0, 436.0], [19.1, 436.0], [19.2, 436.0], [19.3, 437.0], [19.4, 437.0], [19.5, 437.0], [19.6, 437.0], [19.7, 437.0], [19.8, 437.0], [19.9, 437.0], [20.0, 437.0], [20.1, 437.0], [20.2, 437.0], [20.3, 437.0], [20.4, 437.0], [20.5, 437.0], [20.6, 437.0], [20.7, 438.0], [20.8, 438.0], [20.9, 438.0], [21.0, 438.0], [21.1, 438.0], [21.2, 438.0], [21.3, 438.0], [21.4, 438.0], [21.5, 438.0], [21.6, 438.0], [21.7, 438.0], [21.8, 438.0], [21.9, 438.0], [22.0, 438.0], [22.1, 438.0], [22.2, 438.0], [22.3, 438.0], [22.4, 439.0], [22.5, 439.0], [22.6, 439.0], [22.7, 439.0], [22.8, 439.0], [22.9, 439.0], [23.0, 439.0], [23.1, 439.0], [23.2, 439.0], [23.3, 439.0], [23.4, 439.0], [23.5, 439.0], [23.6, 439.0], [23.7, 439.0], [23.8, 439.0], [23.9, 439.0], [24.0, 439.0], [24.1, 439.0], [24.2, 439.0], [24.3, 439.0], [24.4, 439.0], [24.5, 439.0], [24.6, 439.0], [24.7, 439.0], [24.8, 440.0], [24.9, 440.0], [25.0, 440.0], [25.1, 440.0], [25.2, 440.0], [25.3, 440.0], [25.4, 440.0], [25.5, 440.0], [25.6, 440.0], [25.7, 440.0], [25.8, 440.0], [25.9, 440.0], [26.0, 440.0], [26.1, 441.0], [26.2, 441.0], [26.3, 441.0], [26.4, 441.0], [26.5, 441.0], [26.6, 441.0], [26.7, 441.0], [26.8, 441.0], [26.9, 441.0], [27.0, 441.0], [27.1, 441.0], [27.2, 441.0], [27.3, 441.0], [27.4, 441.0], [27.5, 441.0], [27.6, 441.0], [27.7, 441.0], [27.8, 442.0], [27.9, 442.0], [28.0, 442.0], [28.1, 442.0], [28.2, 442.0], [28.3, 442.0], [28.4, 442.0], [28.5, 442.0], [28.6, 442.0], [28.7, 442.0], [28.8, 442.0], [28.9, 442.0], [29.0, 442.0], [29.1, 442.0], [29.2, 442.0], [29.3, 442.0], [29.4, 442.0], [29.5, 442.0], [29.6, 442.0], [29.7, 442.0], [29.8, 443.0], [29.9, 443.0], [30.0, 443.0], [30.1, 443.0], [30.2, 443.0], [30.3, 443.0], [30.4, 443.0], [30.5, 443.0], [30.6, 443.0], [30.7, 443.0], [30.8, 443.0], [30.9, 443.0], [31.0, 443.0], [31.1, 443.0], [31.2, 443.0], [31.3, 443.0], [31.4, 444.0], [31.5, 444.0], [31.6, 444.0], [31.7, 444.0], [31.8, 444.0], [31.9, 444.0], [32.0, 444.0], [32.1, 444.0], [32.2, 444.0], [32.3, 444.0], [32.4, 445.0], [32.5, 445.0], [32.6, 445.0], [32.7, 445.0], [32.8, 445.0], [32.9, 445.0], [33.0, 445.0], [33.1, 445.0], [33.2, 445.0], [33.3, 445.0], [33.4, 445.0], [33.5, 445.0], [33.6, 446.0], [33.7, 446.0], [33.8, 446.0], [33.9, 446.0], [34.0, 446.0], [34.1, 446.0], [34.2, 446.0], [34.3, 446.0], [34.4, 446.0], [34.5, 446.0], [34.6, 446.0], [34.7, 446.0], [34.8, 446.0], [34.9, 446.0], [35.0, 446.0], [35.1, 446.0], [35.2, 446.0], [35.3, 447.0], [35.4, 447.0], [35.5, 447.0], [35.6, 447.0], [35.7, 447.0], [35.8, 447.0], [35.9, 447.0], [36.0, 447.0], [36.1, 447.0], [36.2, 447.0], [36.3, 447.0], [36.4, 447.0], [36.5, 447.0], [36.6, 447.0], [36.7, 447.0], [36.8, 447.0], [36.9, 447.0], [37.0, 447.0], [37.1, 447.0], [37.2, 447.0], [37.3, 448.0], [37.4, 448.0], [37.5, 448.0], [37.6, 448.0], [37.7, 448.0], [37.8, 448.0], [37.9, 448.0], [38.0, 448.0], [38.1, 448.0], [38.2, 448.0], [38.3, 448.0], [38.4, 449.0], [38.5, 449.0], [38.6, 449.0], [38.7, 449.0], [38.8, 449.0], [38.9, 449.0], [39.0, 449.0], [39.1, 449.0], [39.2, 449.0], [39.3, 450.0], [39.4, 450.0], [39.5, 450.0], [39.6, 450.0], [39.7, 451.0], [39.8, 451.0], [39.9, 451.0], [40.0, 451.0], [40.1, 451.0], [40.2, 451.0], [40.3, 451.0], [40.4, 451.0], [40.5, 451.0], [40.6, 451.0], [40.7, 451.0], [40.8, 451.0], [40.9, 452.0], [41.0, 452.0], [41.1, 452.0], [41.2, 452.0], [41.3, 452.0], [41.4, 452.0], [41.5, 453.0], [41.6, 453.0], [41.7, 454.0], [41.8, 454.0], [41.9, 454.0], [42.0, 454.0], [42.1, 454.0], [42.2, 454.0], [42.3, 455.0], [42.4, 455.0], [42.5, 455.0], [42.6, 456.0], [42.7, 456.0], [42.8, 456.0], [42.9, 456.0], [43.0, 456.0], [43.1, 456.0], [43.2, 456.0], [43.3, 457.0], [43.4, 457.0], [43.5, 458.0], [43.6, 459.0], [43.7, 459.0], [43.8, 459.0], [43.9, 459.0], [44.0, 459.0], [44.1, 460.0], [44.2, 460.0], [44.3, 460.0], [44.4, 461.0], [44.5, 461.0], [44.6, 462.0], [44.7, 462.0], [44.8, 462.0], [44.9, 462.0], [45.0, 462.0], [45.1, 462.0], [45.2, 462.0], [45.3, 462.0], [45.4, 463.0], [45.5, 463.0], [45.6, 463.0], [45.7, 463.0], [45.8, 464.0], [45.9, 464.0], [46.0, 464.0], [46.1, 464.0], [46.2, 464.0], [46.3, 465.0], [46.4, 465.0], [46.5, 465.0], [46.6, 465.0], [46.7, 466.0], [46.8, 466.0], [46.9, 467.0], [47.0, 467.0], [47.1, 467.0], [47.2, 467.0], [47.3, 467.0], [47.4, 468.0], [47.5, 468.0], [47.6, 468.0], [47.7, 468.0], [47.8, 468.0], [47.9, 469.0], [48.0, 469.0], [48.1, 469.0], [48.2, 470.0], [48.3, 471.0], [48.4, 471.0], [48.5, 471.0], [48.6, 472.0], [48.7, 472.0], [48.8, 472.0], [48.9, 472.0], [49.0, 472.0], [49.1, 472.0], [49.2, 473.0], [49.3, 473.0], [49.4, 473.0], [49.5, 473.0], [49.6, 473.0], [49.7, 473.0], [49.8, 473.0], [49.9, 473.0], [50.0, 474.0], [50.1, 474.0], [50.2, 474.0], [50.3, 475.0], [50.4, 475.0], [50.5, 475.0], [50.6, 476.0], [50.7, 476.0], [50.8, 476.0], [50.9, 476.0], [51.0, 477.0], [51.1, 477.0], [51.2, 477.0], [51.3, 477.0], [51.4, 477.0], [51.5, 477.0], [51.6, 477.0], [51.7, 478.0], [51.8, 478.0], [51.9, 478.0], [52.0, 478.0], [52.1, 478.0], [52.2, 478.0], [52.3, 479.0], [52.4, 479.0], [52.5, 479.0], [52.6, 479.0], [52.7, 479.0], [52.8, 479.0], [52.9, 480.0], [53.0, 480.0], [53.1, 480.0], [53.2, 480.0], [53.3, 480.0], [53.4, 480.0], [53.5, 480.0], [53.6, 481.0], [53.7, 481.0], [53.8, 481.0], [53.9, 481.0], [54.0, 481.0], [54.1, 481.0], [54.2, 482.0], [54.3, 482.0], [54.4, 482.0], [54.5, 482.0], [54.6, 482.0], [54.7, 483.0], [54.8, 483.0], [54.9, 483.0], [55.0, 483.0], [55.1, 483.0], [55.2, 483.0], [55.3, 483.0], [55.4, 483.0], [55.5, 483.0], [55.6, 483.0], [55.7, 484.0], [55.8, 484.0], [55.9, 484.0], [56.0, 484.0], [56.1, 484.0], [56.2, 484.0], [56.3, 485.0], [56.4, 485.0], [56.5, 485.0], [56.6, 485.0], [56.7, 485.0], [56.8, 485.0], [56.9, 485.0], [57.0, 485.0], [57.1, 486.0], [57.2, 486.0], [57.3, 486.0], [57.4, 486.0], [57.5, 486.0], [57.6, 487.0], [57.7, 487.0], [57.8, 487.0], [57.9, 487.0], [58.0, 487.0], [58.1, 487.0], [58.2, 488.0], [58.3, 488.0], [58.4, 488.0], [58.5, 488.0], [58.6, 489.0], [58.7, 489.0], [58.8, 489.0], [58.9, 489.0], [59.0, 490.0], [59.1, 490.0], [59.2, 490.0], [59.3, 491.0], [59.4, 491.0], [59.5, 491.0], [59.6, 491.0], [59.7, 491.0], [59.8, 491.0], [59.9, 491.0], [60.0, 491.0], [60.1, 491.0], [60.2, 492.0], [60.3, 492.0], [60.4, 492.0], [60.5, 492.0], [60.6, 492.0], [60.7, 492.0], [60.8, 492.0], [60.9, 492.0], [61.0, 492.0], [61.1, 492.0], [61.2, 493.0], [61.3, 493.0], [61.4, 494.0], [61.5, 494.0], [61.6, 494.0], [61.7, 494.0], [61.8, 494.0], [61.9, 494.0], [62.0, 494.0], [62.1, 495.0], [62.2, 495.0], [62.3, 495.0], [62.4, 495.0], [62.5, 495.0], [62.6, 495.0], [62.7, 496.0], [62.8, 496.0], [62.9, 496.0], [63.0, 496.0], [63.1, 496.0], [63.2, 496.0], [63.3, 497.0], [63.4, 497.0], [63.5, 498.0], [63.6, 498.0], [63.7, 498.0], [63.8, 498.0], [63.9, 498.0], [64.0, 498.0], [64.1, 498.0], [64.2, 498.0], [64.3, 498.0], [64.4, 498.0], [64.5, 498.0], [64.6, 498.0], [64.7, 499.0], [64.8, 499.0], [64.9, 499.0], [65.0, 499.0], [65.1, 499.0], [65.2, 499.0], [65.3, 500.0], [65.4, 500.0], [65.5, 500.0], [65.6, 500.0], [65.7, 500.0], [65.8, 500.0], [65.9, 500.0], [66.0, 500.0], [66.1, 501.0], [66.2, 501.0], [66.3, 501.0], [66.4, 501.0], [66.5, 501.0], [66.6, 502.0], [66.7, 502.0], [66.8, 502.0], [66.9, 502.0], [67.0, 502.0], [67.1, 502.0], [67.2, 502.0], [67.3, 502.0], [67.4, 502.0], [67.5, 502.0], [67.6, 502.0], [67.7, 503.0], [67.8, 503.0], [67.9, 503.0], [68.0, 503.0], [68.1, 503.0], [68.2, 503.0], [68.3, 503.0], [68.4, 503.0], [68.5, 503.0], [68.6, 503.0], [68.7, 503.0], [68.8, 504.0], [68.9, 504.0], [69.0, 504.0], [69.1, 505.0], [69.2, 505.0], [69.3, 505.0], [69.4, 505.0], [69.5, 505.0], [69.6, 505.0], [69.7, 506.0], [69.8, 506.0], [69.9, 506.0], [70.0, 506.0], [70.1, 506.0], [70.2, 506.0], [70.3, 507.0], [70.4, 507.0], [70.5, 507.0], [70.6, 507.0], [70.7, 507.0], [70.8, 508.0], [70.9, 508.0], [71.0, 508.0], [71.1, 509.0], [71.2, 509.0], [71.3, 509.0], [71.4, 510.0], [71.5, 510.0], [71.6, 510.0], [71.7, 510.0], [71.8, 510.0], [71.9, 510.0], [72.0, 511.0], [72.1, 511.0], [72.2, 511.0], [72.3, 511.0], [72.4, 511.0], [72.5, 511.0], [72.6, 511.0], [72.7, 512.0], [72.8, 512.0], [72.9, 512.0], [73.0, 512.0], [73.1, 512.0], [73.2, 513.0], [73.3, 513.0], [73.4, 513.0], [73.5, 513.0], [73.6, 514.0], [73.7, 514.0], [73.8, 514.0], [73.9, 514.0], [74.0, 514.0], [74.1, 514.0], [74.2, 514.0], [74.3, 515.0], [74.4, 515.0], [74.5, 515.0], [74.6, 516.0], [74.7, 516.0], [74.8, 516.0], [74.9, 516.0], [75.0, 516.0], [75.1, 516.0], [75.2, 516.0], [75.3, 517.0], [75.4, 517.0], [75.5, 517.0], [75.6, 517.0], [75.7, 517.0], [75.8, 517.0], [75.9, 517.0], [76.0, 518.0], [76.1, 518.0], [76.2, 518.0], [76.3, 518.0], [76.4, 518.0], [76.5, 519.0], [76.6, 519.0], [76.7, 519.0], [76.8, 519.0], [76.9, 520.0], [77.0, 520.0], [77.1, 520.0], [77.2, 520.0], [77.3, 520.0], [77.4, 520.0], [77.5, 520.0], [77.6, 520.0], [77.7, 521.0], [77.8, 521.0], [77.9, 521.0], [78.0, 521.0], [78.1, 521.0], [78.2, 521.0], [78.3, 521.0], [78.4, 521.0], [78.5, 521.0], [78.6, 521.0], [78.7, 522.0], [78.8, 522.0], [78.9, 522.0], [79.0, 522.0], [79.1, 522.0], [79.2, 523.0], [79.3, 523.0], [79.4, 523.0], [79.5, 523.0], [79.6, 523.0], [79.7, 523.0], [79.8, 524.0], [79.9, 524.0], [80.0, 524.0], [80.1, 525.0], [80.2, 525.0], [80.3, 525.0], [80.4, 525.0], [80.5, 526.0], [80.6, 526.0], [80.7, 526.0], [80.8, 526.0], [80.9, 526.0], [81.0, 526.0], [81.1, 526.0], [81.2, 526.0], [81.3, 527.0], [81.4, 527.0], [81.5, 527.0], [81.6, 528.0], [81.7, 529.0], [81.8, 529.0], [81.9, 529.0], [82.0, 529.0], [82.1, 529.0], [82.2, 529.0], [82.3, 530.0], [82.4, 530.0], [82.5, 530.0], [82.6, 531.0], [82.7, 531.0], [82.8, 531.0], [82.9, 532.0], [83.0, 532.0], [83.1, 532.0], [83.2, 533.0], [83.3, 533.0], [83.4, 533.0], [83.5, 533.0], [83.6, 533.0], [83.7, 534.0], [83.8, 534.0], [83.9, 534.0], [84.0, 534.0], [84.1, 535.0], [84.2, 535.0], [84.3, 535.0], [84.4, 535.0], [84.5, 535.0], [84.6, 535.0], [84.7, 535.0], [84.8, 536.0], [84.9, 536.0], [85.0, 537.0], [85.1, 537.0], [85.2, 537.0], [85.3, 537.0], [85.4, 538.0], [85.5, 538.0], [85.6, 538.0], [85.7, 539.0], [85.8, 539.0], [85.9, 539.0], [86.0, 540.0], [86.1, 540.0], [86.2, 541.0], [86.3, 541.0], [86.4, 543.0], [86.5, 543.0], [86.6, 543.0], [86.7, 543.0], [86.8, 544.0], [86.9, 544.0], [87.0, 544.0], [87.1, 544.0], [87.2, 544.0], [87.3, 545.0], [87.4, 546.0], [87.5, 547.0], [87.6, 547.0], [87.7, 547.0], [87.8, 547.0], [87.9, 547.0], [88.0, 548.0], [88.1, 548.0], [88.2, 548.0], [88.3, 549.0], [88.4, 549.0], [88.5, 549.0], [88.6, 550.0], [88.7, 550.0], [88.8, 551.0], [88.9, 552.0], [89.0, 554.0], [89.1, 554.0], [89.2, 555.0], [89.3, 555.0], [89.4, 556.0], [89.5, 556.0], [89.6, 557.0], [89.7, 559.0], [89.8, 559.0], [89.9, 560.0], [90.0, 560.0], [90.1, 561.0], [90.2, 561.0], [90.3, 561.0], [90.4, 562.0], [90.5, 562.0], [90.6, 563.0], [90.7, 564.0], [90.8, 565.0], [90.9, 565.0], [91.0, 565.0], [91.1, 566.0], [91.2, 566.0], [91.3, 567.0], [91.4, 567.0], [91.5, 568.0], [91.6, 569.0], [91.7, 569.0], [91.8, 569.0], [91.9, 570.0], [92.0, 571.0], [92.1, 572.0], [92.2, 573.0], [92.3, 573.0], [92.4, 574.0], [92.5, 575.0], [92.6, 576.0], [92.7, 577.0], [92.8, 578.0], [92.9, 579.0], [93.0, 579.0], [93.1, 580.0], [93.2, 580.0], [93.3, 580.0], [93.4, 583.0], [93.5, 583.0], [93.6, 583.0], [93.7, 584.0], [93.8, 585.0], [93.9, 586.0], [94.0, 586.0], [94.1, 586.0], [94.2, 586.0], [94.3, 587.0], [94.4, 588.0], [94.5, 589.0], [94.6, 589.0], [94.7, 589.0], [94.8, 589.0], [94.9, 589.0], [95.0, 590.0], [95.1, 591.0], [95.2, 591.0], [95.3, 592.0], [95.4, 593.0], [95.5, 594.0], [95.6, 594.0], [95.7, 595.0], [95.8, 596.0], [95.9, 597.0], [96.0, 597.0], [96.1, 597.0], [96.2, 598.0], [96.3, 598.0], [96.4, 598.0], [96.5, 598.0], [96.6, 599.0], [96.7, 602.0], [96.8, 604.0], [96.9, 604.0], [97.0, 605.0], [97.1, 605.0], [97.2, 605.0], [97.3, 605.0], [97.4, 605.0], [97.5, 606.0], [97.6, 608.0], [97.7, 609.0], [97.8, 610.0], [97.9, 610.0], [98.0, 612.0], [98.1, 612.0], [98.2, 615.0], [98.3, 615.0], [98.4, 615.0], [98.5, 616.0], [98.6, 617.0], [98.7, 617.0], [98.8, 618.0], [98.9, 619.0], [99.0, 620.0], [99.1, 624.0], [99.2, 629.0], [99.3, 632.0], [99.4, 648.0], [99.5, 652.0], [99.6, 669.0], [99.7, 700.0], [99.8, 721.0], [99.9, 729.0], [100.0, 1452.0]], "isOverall": false, "label": "POST /auth/login", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 1.0, "minX": 300.0, "maxY": 790.0, "series": [{"data": [[600.0, 37.0], [300.0, 1.0], [700.0, 3.0], [1400.0, 1.0], [400.0, 790.0], [500.0, 380.0]], "isOverall": false, "label": "POST /auth/login", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 1400.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 412.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 800.0, "series": [{"data": [[0.0, 800.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 412.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 42.15111940298511, "minX": 1.77611466E12, "maxY": 48.224852071005905, "series": [{"data": [[1.77611472E12, 48.224852071005905], [1.77611466E12, 42.15111940298511]], "isOverall": false, "label": "TG - Prueba de Carga Login", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.77611472E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 419.0, "minX": 4.0, "maxY": 592.0, "series": [{"data": [[32.0, 455.3333333333333], [33.0, 445.2], [34.0, 441.2], [35.0, 509.44444444444446], [36.0, 423.0], [37.0, 505.6666666666667], [38.0, 505.2857142857143], [39.0, 437.1666666666667], [40.0, 481.8333333333333], [41.0, 436.8], [42.0, 427.3333333333333], [43.0, 457.6666666666667], [44.0, 437.0], [45.0, 487.3333333333333], [46.0, 512.1818181818181], [47.0, 455.66666666666663], [48.0, 495.75], [49.0, 456.37500000000006], [50.0, 484.625518672199], [4.0, 592.0], [5.0, 419.0], [6.0, 557.0], [7.0, 483.16666666666663], [8.0, 450.5], [9.0, 485.0], [10.0, 489.25], [11.0, 459.25], [12.0, 502.25], [13.0, 440.0], [14.0, 529.4], [15.0, 446.57142857142856], [16.0, 512.1666666666666], [17.0, 451.25], [18.0, 497.0], [19.0, 503.14285714285717], [20.0, 475.5], [21.0, 541.1666666666667], [22.0, 507.14285714285717], [23.0, 434.5], [24.0, 508.3333333333333], [25.0, 475.0], [26.0, 491.8], [27.0, 477.6666666666667], [28.0, 427.83333333333337], [29.0, 483.5], [30.0, 477.7142857142857], [31.0, 429.6666666666667]], "isOverall": false, "label": "POST /auth/login", "isController": false}, {"data": [[45.538778877887744, 483.51980198019817]], "isOverall": false, "label": "POST /auth/login-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 2329.7833333333333, "minX": 1.77611466E12, "maxY": 9345.6, "series": [{"data": [[1.77611472E12, 9345.6], [1.77611466E12, 7406.85]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.77611472E12, 2938.4166666666665], [1.77611466E12, 2329.7833333333333]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.77611472E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 476.6063432835818, "minX": 1.77611466E12, "maxY": 489.0014792899414, "series": [{"data": [[1.77611472E12, 489.0014792899414], [1.77611466E12, 476.6063432835818]], "isOverall": false, "label": "POST /auth/login", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.77611472E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 476.5727611940297, "minX": 1.77611466E12, "maxY": 488.98520710059165, "series": [{"data": [[1.77611472E12, 488.98520710059165], [1.77611466E12, 476.5727611940297]], "isOverall": false, "label": "POST /auth/login", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.77611472E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 163.07276119402977, "minX": 1.77611466E12, "maxY": 168.22928994082832, "series": [{"data": [[1.77611472E12, 168.22928994082832], [1.77611466E12, 163.07276119402977]], "isOverall": false, "label": "POST /auth/login", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.77611472E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 397.0, "minX": 1.77611466E12, "maxY": 1452.0, "series": [{"data": [[1.77611472E12, 1452.0], [1.77611466E12, 729.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.77611472E12, 567.3000000000001], [1.77611466E12, 547.3]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.77611472E12, 620.46], [1.77611466E12, 651.0499999999998]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.77611472E12, 596.0], [1.77611466E12, 583.4499999999999]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.77611472E12, 403.0], [1.77611466E12, 397.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.77611472E12, 480.5], [1.77611466E12, 465.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.77611472E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 425.0, "minX": 11.0, "maxY": 489.0, "series": [{"data": [[11.0, 425.0], [15.0, 474.0], [16.0, 443.0], [17.0, 480.5], [18.0, 471.5], [19.0, 461.0], [20.0, 488.0], [21.0, 475.5], [22.0, 480.5], [23.0, 489.0], [24.0, 452.5], [25.0, 482.5], [26.0, 466.0], [27.0, 452.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 27.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 425.0, "minX": 11.0, "maxY": 489.0, "series": [{"data": [[11.0, 425.0], [15.0, 474.0], [16.0, 443.0], [17.0, 480.5], [18.0, 471.5], [19.0, 461.0], [20.0, 488.0], [21.0, 475.5], [22.0, 480.5], [23.0, 489.0], [24.0, 452.5], [25.0, 482.5], [26.0, 466.0], [27.0, 452.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 27.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 9.1, "minX": 1.77611466E12, "maxY": 11.1, "series": [{"data": [[1.77611472E12, 11.1], [1.77611466E12, 9.1]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.77611472E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 8.933333333333334, "minX": 1.77611466E12, "maxY": 11.266666666666667, "series": [{"data": [[1.77611472E12, 11.266666666666667], [1.77611466E12, 8.933333333333334]], "isOverall": false, "label": "201", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.77611472E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 8.933333333333334, "minX": 1.77611466E12, "maxY": 11.266666666666667, "series": [{"data": [[1.77611472E12, 11.266666666666667], [1.77611466E12, 8.933333333333334]], "isOverall": false, "label": "POST /auth/login-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.77611472E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 8.933333333333334, "minX": 1.77611466E12, "maxY": 11.266666666666667, "series": [{"data": [[1.77611472E12, 11.266666666666667], [1.77611466E12, 8.933333333333334]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.77611472E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

