const std ={
        name:"Rehnuma",
        ban:44,
        eng:66,
        math:76,
        sci:59,
        getAvg(){
                let avg=(this.ban+this.eng+this.math+this.sci)/4;
                console.log(`${this.name} got ${avg} marks in average!`);
        }
};

std.getAvg();
