var timer;
var currentTime;
var timeText;
var timeArray = [];
var starchArray = [];
var maltoseArray = [];
var glucoseArray = [];
var starchmM;
var maltosemM;
var glucosemM;
var data;

class Simulation extends Phaser.Scene{
    constructor(){
        super('Simulation');
    }
    preload(){
        
    }
    
    create (){
        currentTime = 0;
        timeArray = [];
        starchArray = [];
        maltoseArray = [];
        glucoseArray = [];
        data = [];
                
        document.getElementById("starch").disabled = true;
        document.getElementById("maltose").disabled = true;
        document.getElementById("glucose").disabled = true;
        document.getElementById("amylase").disabled = true;
        document.getElementById("maltase").disabled = true;
        document.getElementById("inhibitor").disabled = true;
        document.getElementById("temp").disabled = true;
        document.getElementById("pH").disabled = true;
        var pH = document.getElementById("pH").value;
        var temp = document.getElementById("temp").value;
        var speed = ((temp/5) - 4) * 50;
        
        //get starting values for molecules
        starchmM = document.getElementById("starch").value;
        maltosemM = document.getElementById("maltose").value;
        glucosemM = document.getElementById("glucose").value;
        var starchNum = starchmM * 2;
        var maltoseNum = maltosemM * 2;
        var glucoseNum = glucosemM * 2;
        var amylasemM = document.getElementById("amylase").value;
        var maltasemM = document.getElementById("maltase").value;
        var amylaseNum = amylasemM * 2;
        var maltaseNum = maltasemM * 2;
        var inhibitormM = document.getElementById("inhibitor").value;
        var inhibitorNum = inhibitormM * 2;
        var denaturedAmylaseNum = 0;
        var tempADenatureChance = 0;
        var pHADenatureChance = 0;
        var denaturedMaltaseNum = 0;
        var tempMDenatureChance = 0;
        var pHMDenatureChance = 0;
        
        

        //determine amylase vs. denatured amylase numbers given temp and pH
        if (temp == 55){
            tempADenatureChance = 1;
        } else if (temp == 50){
            tempADenatureChance = Phaser.Math.Between(8, 10)/10;
        } else if (temp == 45){
            tempADenatureChance = Phaser.Math.Between(1, 3)/10;
        }
        
        if (pH < 6 || pH > 8){
            pHADenatureChance = 1;     
        } else if (pH == 6 || pH == 8){
            pHADenatureChance = Phaser.Math.Between(5, 10)/10;
        } else if (pH == 6.5 || pH == 7.5){
            pHADenatureChance = Phaser.Math.Between(0, 3)/10;
        }
        
        var denaturedAmylaseChance = tempADenatureChance + pHADenatureChance;
        
        if (denaturedAmylaseChance > 1){
            denaturedAmylaseChance = 1;
        }
        denaturedAmylaseNum = Math.round(amylaseNum * denaturedAmylaseChance);
        amylaseNum = amylaseNum - denaturedAmylaseNum;
        //var amylaseMax = amylaseNum;
        
        //determine maltase vs. denatured amylase numbers given temp and pH
        if (temp == 55){
            tempMDenatureChance = 1;
        } else if (temp == 50){
            tempMDenatureChance = Phaser.Math.Between(6, 10)/10;
        } else if (temp == 45){
            tempMDenatureChance = Phaser.Math.Between(0, 3)/10;
        }
        
        if (pH < 5.5 || pH > 7.5){
            pHMDenatureChance = 1;     
        } else if (pH == 5.5 || pH == 7.5){
            pHMDenatureChance = Phaser.Math.Between(5, 10)/10;
        } else if (pH == 6 || pH == 7){
            pHMDenatureChance = Phaser.Math.Between(0, 3)/10;
        }
        
        var denaturedMaltaseChance = tempMDenatureChance + pHMDenatureChance;
        
        if (denaturedMaltaseChance > 1){
            denaturedMaltaseChance = 1;
        }
        denaturedMaltaseNum = Math.round(maltaseNum * denaturedMaltaseChance);
        maltaseNum = maltaseNum - denaturedMaltaseNum;
    
        this.add.image(110, 30, 'starchSensor');
        this.add.image(320, 30, 'maltoseSensor');
        this.add.image(530, 30, 'glucoseSensor');
        var pauseButton = this.add.image(550, 220, 'pauseButton').setInteractive({ cursor: 'pointer' });
        var resetButton = this.add.image(550, 290, 'reset').setInteractive({ cursor: 'pointer' });
        this.add.image(550, 150, 'time');
        this.add.image(250, 350, 'beaker');
    
    
        //text is sensor y - 10, x - 20
        var starchText = this.add.text(88, 23, starchmM, { fontFamily: 'Lucida Console', fontSize: 15, fill: '#00FF00' });
        var maltoseText = this.add.text(308, 23, maltosemM, { fontFamily: 'Lucida Console', fontSize: 15, fill: '#00FF00' });
        var glucoseText = this.add.text(518, 23, glucosemM, { fontFamily: 'Lucida Console', fontSize: 15, fill: '#00FF00' });
        timeText = this.add.text(500, 142, '', { fontFamily: 'Lucida Console', fontSize: 15, fill: '#00FF00' });
        
        //records initial data
        record();
        
        var beakerBounds = new Phaser.Geom.Rectangle(50, 150, 400, 440);
    
        var starch = this.physics.add.group({
            bounceX: 1,
            bounceY: 1,
            customBoundsRectangle: beakerBounds,
            collideWorldBounds: true,
            maxVelocityY: speed,
            maxVelocityX: speed,
        });

        for (var i = 0; i < starchNum; i++){
            starch.create(Phaser.Math.Between(50, 400), Phaser.Math.Between(100, 600), 'starch').setVelocityX(speed * setDirection()).setVelocityY(speed * setDirection());
        }
        
        var maltose = this.physics.add.group({
            bounceX: 1,
            bounceY: 1,
            customBoundsRectangle: beakerBounds,
            collideWorldBounds: true,
            maxVelocityY: speed,
            maxVelocityX: speed,
        });
        
        for (var i = 0; i < maltoseNum; i++){
            maltose.create(Phaser.Math.Between(50, 350), Phaser.Math.Between(100, 600), 'maltose').setVelocityX(speed * setDirection()).setVelocityY(speed * setDirection());
        }
    
        var glucose = this.physics.add.group({
            bounceX: 1,
            bounceY: 1,
            customBoundsRectangle: beakerBounds,
            collideWorldBounds: true,
            velocityX: speed,
            velocityY: speed,
            maxVelocityY: speed,
            maxVelocityX: speed,
        });
    
        for (var i = 0; i < glucoseNum; i++){
            glucose.create(Phaser.Math.Between(50, 350), Phaser.Math.Between(100, 600), 'glucose');
        }
    
    
        var amylase = this.physics.add.group({
            bounceX: 1,
            bounceY: 1,
            customBoundsRectangle: beakerBounds,
            collideWorldBounds: true,
            velocityX: speed,
            velocityY: speed,
            maxVelocityY: speed,
            maxVelocityX: speed,
        
        });
        for (var i = 0; i < amylaseNum; i++){
            amylase.create(Phaser.Math.Between(50, 350), Phaser.Math.Between(100, 600), 'amylase');
        
        }
        
        var denaturedAmylase = this.physics.add.group({
            bounceX: 1,
            bounceY: 1,
            customBoundsRectangle: beakerBounds,
            collideWorldBounds: true,
            velocityX: speed,
            velocityY: speed,
            maxVelocityY: speed,
            maxVelocityX: speed,
        
        });
        for (var i = 0; i < denaturedAmylaseNum; i++){
            denaturedAmylase.create(Phaser.Math.Between(50, 350), Phaser.Math.Between(100, 600), 'denaturedAmylase');
        
        }
        
        var inhibitor = this.physics.add.group({
            bounceX: 1,
            bounceY: 1,
            customBoundsRectangle: beakerBounds,
            collideWorldBounds: true,
            velocityX: speed,
            velocityY: speed,
            maxVelocityY: speed,
            maxVelocityX: speed,
        
        });
        for (var i = 0; i < inhibitorNum; i++){
            inhibitor.create(Phaser.Math.Between(50, 350), Phaser.Math.Between(100, 600), 'inhibitor');
        
        }
        
        var inhibitedAmylase = this.physics.add.group({
            bounceX: 1,
            bounceY: 1,
            customBoundsRectangle: beakerBounds,
            collideWorldBounds: true,
            velocityX: speed,
            velocityY: speed,
            maxVelocityY: speed,
            maxVelocityX: speed,
        
        });
        //for (var i = 0; i < inhibitedAmylaseNum; i++){
          //  inhibitedAmylase.create(Phaser.Math.Between(50, 350), Phaser.Math.Between(100, 600), 'inhibitedAmylase');
        
    //    }
    
        var maltase = this.physics.add.group({
            bounceX: 1,
            bounceY: 1,
            customBoundsRectangle: beakerBounds,
            collideWorldBounds: true,
            velocityX: speed,
            velocityY: speed,
            maxVelocityY: speed,
            maxVelocityX: speed,
        });
        for (var i = 0; i < maltaseNum; i++){
            maltase.create(Phaser.Math.Between(50, 350), Phaser.Math.Between(100, 600), 'maltase');
        
        }
        
        var denaturedMaltase = this.physics.add.group({
            bounceX: 1,
            bounceY: 1,
            customBoundsRectangle: beakerBounds,
            collideWorldBounds: true,
            velocityX: speed,
            velocityY: speed,
            maxVelocityY: speed,
            maxVelocityX: speed,
        });
        for (var i = 0; i < denaturedMaltaseNum; i++){
            denaturedMaltase.create(Phaser.Math.Between(50, 350), Phaser.Math.Between(100, 600), 'denaturedMaltase');
        
        }
            
    
    
        //collisions with no action
        
        this.physics.add.collider(starch, starch);
        this.physics.add.collider(amylase, amylase);
        this.physics.add.collider(maltose, maltose);
        this.physics.add.collider(maltase, maltase);
        this.physics.add.collider(glucose, glucose);
        this.physics.add.collider(denaturedAmylase, denaturedAmylase);
        this.physics.add.collider(denaturedMaltase, denaturedMaltase);
        this.physics.add.collider(inhibitor, inhibitor);
        
        this.physics.add.collider(maltose, amylase);
        this.physics.add.collider(maltose, starch);
        this.physics.add.collider(maltase, starch);
        this.physics.add.collider(maltase, amylase);
        this.physics.add.collider(glucose, starch);
        this.physics.add.collider(glucose, maltose);
        this.physics.add.collider(glucose, amylase);
        this.physics.add.collider(glucose, maltase);
        this.physics.add.collider(denaturedAmylase, amylase);
        this.physics.add.collider(denaturedAmylase, maltose);
        this.physics.add.collider(denaturedAmylase, maltase);
        this.physics.add.collider(denaturedAmylase, glucose);
        this.physics.add.collider(denaturedAmylase, starch);
        this.physics.add.collider(denaturedMaltase, denaturedAmylase);
        this.physics.add.collider(denaturedMaltase, amylase);
        this.physics.add.collider(denaturedMaltase, maltase);
        this.physics.add.collider(denaturedMaltase, maltose);
        this.physics.add.collider(denaturedMaltase, starch);
        this.physics.add.collider(denaturedMaltase, glucose);
        this.physics.add.collider(inhibitor, denaturedMaltase);
        this.physics.add.collider(inhibitor, denaturedAmylase);
        this.physics.add.collider(inhibitor, maltase);
        this.physics.add.collider(inhibitor, starch);
        this.physics.add.collider(inhibitor, maltose);
        this.physics.add.collider(inhibitor, glucose);
        this.physics.add.collider(inhibitedAmylase, amylase);
        this.physics.add.collider(inhibitedAmylase, inhibitor);
        this.physics.add.collider(inhibitedAmylase, maltose);
        this.physics.add.collider(inhibitedAmylase, maltase);
        this.physics.add.collider(inhibitedAmylase, glucose);
        this.physics.add.collider(inhibitedAmylase, denaturedAmylase);
        this.physics.add.collider(inhibitedAmylase, denaturedMaltase);
        
            
        //reaction collisions, product molecules added, substrate removed.
        this.physics.add.collider(amylase, starch, function (amylase, starch)
            {
                maltose.create(starch.x + 10, starch.y, 'maltose').setVelocityX(speed * setDirection()).setVelocityY(speed * setDirection());
                maltose.create(starch.x - 10, starch.y, 'maltose').setVelocityX(speed * setDirection()).setVelocityY(speed * setDirection());
                starch.destroy();
                maltoseNum = maltoseNum + 2;
                starchNum = starchNum - 1;
                starchmM = starchNum / 2;
                maltosemM = maltoseNum / 2;
                starchText.setText(starchmM);
                maltoseText.setText(maltosemM);
            });
    
        this.physics.add.collider(maltase, maltose, function (maltase, maltose)
            {
                glucose.create(maltose.x + 10, maltose.y, 'glucose').setVelocityX(speed * setDirection()).setVelocityY(speed * setDirection());
                glucose.create(maltose.x - 10, maltose.y, 'glucose').setVelocityX(speed * setDirection()).setVelocityY(speed * setDirection());
                maltose.destroy();
                glucoseNum = glucoseNum + 2;
                maltoseNum--;
                maltosemM = maltoseNum / 2;
                glucosemM = glucoseNum / 2;
                maltoseText.setText(maltosemM);    
                glucoseText.setText(glucosemM);
            
            
            
            });
        
        //inhibitor collisions ***KNOWN BUG - OCCASIONALLY EXTRA AMYLASE APPEAR***
        this.physics.add.collider(amylase, inhibitor, function (amylase, inhibitor)
            {
                inhibitedAmylase.create(amylase.x, amylase.y, 'inhibitedAmylase').setVelocityX(speed * setDirection()).setVelocityY(speed * setDirection());
                amylase.destroy();
                inhibitor.destroy();
                            
            });
        
                
        this.physics.add.collider(inhibitedAmylase, inhibitedAmylase, function (inhibitedAmylase)
            {
                inhibitedAmylase.destroy();
                amylase.create(xAdjust(inhibitedAmylase, 10, beakerBounds), yAdjust(inhibitedAmylase, 10, beakerBounds), 'amylase').setVelocityX(speed * setDirection()).setVelocityY(speed * setDirection());
                inhibitor.create(xAdjust(inhibitedAmylase, -10, beakerBounds), yAdjust(inhibitedAmylase, 10, beakerBounds), 'inhibitor').setVelocityX(speed * setDirection()).setVelocityY(speed * setDirection());
                            
            });
        
        this.physics.add.collider(inhibitedAmylase, starch, function (inhibitedAmylase)
            {
                inhibitedAmylase.destroy();
                amylase.create(xAdjust(inhibitedAmylase, 10, beakerBounds), yAdjust(inhibitedAmylase, 10, beakerBounds), 'amylase').setVelocityX(speed * setDirection()).setVelocityY(speed * setDirection());
                inhibitor.create(xAdjust(inhibitedAmylase, -10, beakerBounds), yAdjust(inhibitedAmylase, 10, beakerBounds), 'inhibitor').setVelocityX(speed * setDirection()).setVelocityY(speed * setDirection());
                            
            });
        
        resetButton.on('pointerdown', function () {
            //returns to start scene    
            this.scene.start('Start');
        }, this);
        //record function runs every second
        timer = this.time.addEvent({ delay: 1000, callback: record, loop: true });
        
        pauseButton.on('pointerdown', function () {
            this.scene.pause();
            //starts pause scene, resumes by interacting with that scene    
            this.scene.launch('Paused');
            
        }, this);
        
    }
    

    update(){
        
        //timeText.setText(currentTime + ' seconds');
            
    }
    
    
}

//paused scene controls the restart while all elements on simulation scene are inactive due to pause
class Paused extends Phaser.Scene{
    constructor(){
        super('Paused');
    }
    preload(){
        
    }
    
    create (){
        var resume = this.add.image(550, 220, 'resumeButton').setInteractive({ cursor: 'pointer' }); 
        var resetButton = this.add.image(550, 290, 'reset').setInteractive({ cursor: 'pointer' });
        this.scene.bringToTop();
        resume.on('pointerdown', function () {
            //sends this scene to back and resumes simulation.
            this.scene.sendToBack();
            this.scene.resume('Simulation');  
            
        }, this);
        
        resetButton.on('pointerdown', function () {
            //returns to start scene    
            this.scene.start('Start');
            this.scene.sendToBack('Simulation', 'Paused');
        }, this);
    }
    
}

//specifices new location inside bounds
function xAdjust(image, position, bounds){
    if (bounds.contains(image.x + position, image.y)){
        var x = image.x + position;
    } else {
        var x = image.x - position;
    }
    
    return x;
}

function yAdjust(image, position, bounds){
    if (bounds.contains(image.x, image.y + position)){
        var y = image.y + position;
    } else {
        var y = image.y - position;
    }
    
    return y;
}

//adds random elements to movement
function setDirection(){
    var random = Phaser.Math.Between(1, 2);
    if (random == 1){
        var factor = 1;
    } else if (random == 2){
        var factor = -1;
    } 
    var random2 = Math.random() * .5 + .5
    var dir = random2 * factor
    return dir;
}
    
//makes arrays for the graph
function record(){
    starchArray.push(starchmM);
    maltoseArray.push(maltosemM);
    glucoseArray.push(glucosemM);
    timeArray.push(currentTime);
    timeText.setText(currentTime + ' seconds');
    currentTime++;
    graph();
}

function graph(){
//plotly graph
    var starchLine = {
        x: timeArray, 
        y: starchArray, 
        type: 'scatter',
        name: 'Starch',
        line: {
            color: '#b8b8b8'
        }
    };
    var maltoseLine = {
		x: timeArray, 
		y: maltoseArray, 
		type: 'scatter',
		name: 'Maltose',
		line: {
            color: '#df7700'
        }
	};
		
	var glucoseLine = {
		x: timeArray,
		y: glucoseArray,
		type: 'scatter',
		name: 'Glucose',
		line: {
                color: '#fbf500'
			}
		};
		
	var layout = {
		title: 'Molecule Concentration',
		xaxis: {
	       title: 'Time (seconds)',
        },
        yaxis: {
            title: 'Concentration (mmol/L)',
        },
        width: 400,
		height: 400,
        plot_bgcolor:"black",
        paper_bgcolor:"black",
        font: {
            family: 'Lucida Console',
            size: 12,
            color: '#FFFFFF'
        } 
    };
			
		data = [starchLine, maltoseLine, glucoseLine];
		Plotly.newPlot('graph', data, layout);
        
}
    