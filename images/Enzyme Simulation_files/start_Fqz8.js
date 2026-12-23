class Start extends Phaser.Scene{
    constructor(){
        super('Start');
    }
    preload(){
        var progressBar = this.add.graphics();
        var progressBox = this.add.graphics();
        progressBox.fillStyle(0x222222, 0.8);
        progressBox.fillRect(240, 270, 320, 50);
        var loadingText = this.add.text(300, 400, 'Loading...', {fontSize: '30px', color: '#FFFFFF'});
        
        this.load.on('progress', function (value) {
            progressBar.fillStyle(0xffffff, 1);
            progressBar.fillRect(250, 280, 300 * value, 30);
        });
 
        this.load.on('complete', function () {
            console.log('complete');
            progressBar.destroy();
            progressBox.destroy();
            loadingText.destroy();
        });
        
        this.load.image('directions', 'assets/directions.png');
        this.load.image('runButton', 'assets/run.png');
        this.load.image('amylase', 'assets/amylase.png');
        this.load.image('amylaseInhibitor', 'assets/amylase inhibitor.png');
        this.load.image('inhibitor', 'assets/amylase inhibitor.png');
        this.load.image('glucose', 'assets/glucose.png');
        this.load.image('maltase', 'assets/maltase.png');
        this.load.image('maltose', 'assets/maltose.png');
        this.load.image('starch', 'assets/starch.png');
        this.load.image('starchSensor', 'assets/starchSensor.png');
        this.load.image('maltoseSensor', 'assets/maltoseSensor.png');
        this.load.image('glucoseSensor', 'assets/glucoseSensor.png');
        this.load.image('denaturedAmylase', 'assets/denaturedAmylase.png');
        this.load.image('denaturedMaltase', 'assets/denaturedMaltase.png');
        this.load.image('inhibitedAmylase', 'assets/inhibitedAmylase.png');
        this.load.image('beaker', 'assets/beaker.png');
        this.load.image('time', 'assets/time.png');
        this.load.image('pauseButton', 'assets/pause.png');
        this.load.image('resumeButton', 'assets/resume.png');
        this.load.image('reset', 'assets/reset.png');
        
        
    }
    
    create (){
        document.getElementById("starch").disabled = false;
        document.getElementById("maltose").disabled = false;
        document.getElementById("glucose").disabled = false;
        document.getElementById("amylase").disabled = false;
        document.getElementById("maltase").disabled = false;
        document.getElementById("inhibitor").disabled = false;
        document.getElementById("temp").disabled = false;
        document.getElementById("pH").disabled = false;
        Plotly.purge('graph');
        
        
        this.add.image(325, 300, 'directions');
        var runButton = this.add.image(300, 325, 'runButton').setInteractive({ cursor: 'pointer' });
        runButton.on('pointerdown', function () {
            this.scene.start('Simulation');
        }, this);
    }
    
}

var config = {
    type: Phaser.CANVAS,
    width: 650,
    height: 600,
    backgroundColor: '#FFFFFF',
    canvas: document.getElementById('canvas'),
    physics: {
        default: 'arcade',
        arcade: {
            debug: false
        }
    },
    scene: [Start, Simulation, Paused]
        
};

var game = new Phaser.Game(config);