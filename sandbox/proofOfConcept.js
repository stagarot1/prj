
import * as THREE from 'three';

//Create scene, camera, and renderer
const scene = new THREE.Scene();
const camera = new 
THREE.PerspectiveCamera( 75, window.innerWidth / window.innerHeight, 0.1, 1000 );

const renderer = new THREE.WebGLRenderer();
renderer.setSize( window.innerWidth, window.innerHeight );
renderer.setAnimationLoop( animate );
document.body.appendChild( renderer.domElement );

//Create a cube and add it to the scene
const geometry = new THREE.BoxGeometry( 1, 1, 1 );

const material = new THREE.MeshBasicMaterial( { color: 0xFFD1DC } );
const cube = new THREE.Mesh( geometry, material );

scene.add( cube );
camera.position.z = 5;

//Animation loop
function animate() {

  //Add rotation to the cube for some basic animation:
  cube.rotation.x += 0.01;
  cube.rotation.y += 0.01;

  renderer.render( scene, camera );

}


//Create a circle:
const geometryC = new THREE.CircleGeometry( 1, 32 );
const materialC = new THREE.MeshBasicMaterial( { color: 0xFFD1DC } );
const circle = new THREE.Mesh( geometryC, materialC );
//Create a ring:
const geometryR = new THREE.RingGeometry( 1, 2, 30 ); 
const materialR = new THREE.MeshBasicMaterial( { color: 0xffff00, side: THREE.DoubleSide } );
const ring = new THREE.Mesh( geometryR, materialR ); 
//Add the ring to the scene:
//scene.add( ring );
//Add the circle to the scene:
//scene.add( circle );
//Add the cube to the scene:

