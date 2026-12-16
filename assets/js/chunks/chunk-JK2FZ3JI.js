import{a as Pe,b as Oe}from"./chunk-2R7SEQ5T.js";import{a as We}from"./chunk-G65FAGVB.js";import{h as Ce}from"./chunk-72VQLDH6.js";import{$ as T,$a as Le,Aa as q,Ca as Ee,Da as ze,Ea as de,F as ge,Fa as De,G as Q,Ga as fe,H as ye,Ha as $,I as m,Ia as Ue,M as R,O,Q as xe,R as W,S as H,V as j,W as se,X as ae,Y as K,ba as Se,c as J,ca as S,cb as A,db as Y,fb as Be,ia as le,jb as X,kb as Z,sa as ce,ua as be,va as _e,xa as Ae,za as Me}from"./chunk-SALIBKHM.js";var Te=new m,Xe=new ye,Ie=new m,He=class extends xe{constructor(e=document.createElement("div")){super(),this.isCSS3DObject=!0,this.element=e,this.element.style.position="absolute",this.element.style.pointerEvents="auto",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.addEventListener("removed",function(){this.traverse(function(t){t.element&&t.element instanceof t.element.ownerDocument.defaultView.Element&&t.element.parentNode!==null&&t.element.remove()})})}copy(e,t){return super.copy(e,t),this.element=e.element.cloneNode(!0),this}};var E=new O,Ze=new O,Ge=class{constructor(e={}){let t=this,n,i,d,l,c={camera:{style:""},objects:new WeakMap},u=e.element!==void 0?e.element:document.createElement("div");u.style.overflow="hidden",this.domElement=u;let f=document.createElement("div");f.style.transformOrigin="0 0",f.style.pointerEvents="none",u.appendChild(f);let p=document.createElement("div");p.style.transformStyle="preserve-3d",f.appendChild(p),this.getSize=function(){return{width:n,height:i}},this.render=function(a,o){let b=o.projectionMatrix.elements[5]*l;o.view&&o.view.enabled?(f.style.transform=`translate( ${-o.view.offsetX*(n/o.view.width)}px, ${-o.view.offsetY*(i/o.view.height)}px )`,f.style.transform+=`scale( ${o.view.fullWidth/o.view.width}, ${o.view.fullHeight/o.view.height} )`):f.style.transform="",a.matrixWorldAutoUpdate===!0&&a.updateMatrixWorld(),o.parent===null&&o.matrixWorldAutoUpdate===!0&&o.updateMatrixWorld();let M,w;o.isOrthographicCamera&&(M=-(o.right+o.left)/2,w=(o.top+o.bottom)/2);let L=o.view&&o.view.enabled?o.view.height/o.view.fullHeight:1,P=o.isOrthographicCamera?`scale( ${L} )scale(`+b+")translate("+s(M)+"px,"+s(w)+"px)"+x(o.matrixWorldInverse):`scale( ${L} )translateZ(`+b+"px)"+x(o.matrixWorldInverse),k=(o.isPerspectiveCamera?"perspective("+b+"px) ":"")+P+"translate("+d+"px,"+l+"px)";c.camera.style!==k&&(p.style.transform=k,c.camera.style=k),C(a,a,o,P)},this.setSize=function(a,o){n=a,i=o,d=n/2,l=i/2,u.style.width=a+"px",u.style.height=o+"px",f.style.width=a+"px",f.style.height=o+"px",p.style.width=a+"px",p.style.height=o+"px"};function s(a){return Math.abs(a)<1e-10?0:a}function x(a){let o=a.elements;return"matrix3d("+s(o[0])+","+s(-o[1])+","+s(o[2])+","+s(o[3])+","+s(o[4])+","+s(-o[5])+","+s(o[6])+","+s(o[7])+","+s(o[8])+","+s(-o[9])+","+s(o[10])+","+s(o[11])+","+s(o[12])+","+s(-o[13])+","+s(o[14])+","+s(o[15])+")"}function h(a){let o=a.elements;return"translate(-50%,-50%)"+("matrix3d("+s(o[0])+","+s(o[1])+","+s(o[2])+","+s(o[3])+","+s(-o[4])+","+s(-o[5])+","+s(-o[6])+","+s(-o[7])+","+s(o[8])+","+s(o[9])+","+s(o[10])+","+s(o[11])+","+s(o[12])+","+s(o[13])+","+s(o[14])+","+s(o[15])+")")}function _(a){a.isCSS3DObject&&(a.element.style.display="none");for(let o=0,b=a.children.length;o<b;o++)_(a.children[o])}function C(a,o,b,M){if(a.visible===!1){_(a);return}if(a.isCSS3DObject){let w=a.layers.test(b.layers)===!0,L=a.element;if(L.style.display=w===!0?"":"none",w===!0){a.onBeforeRender(t,o,b);let P;a.isCSS3DSprite?(E.copy(b.matrixWorldInverse),E.transpose(),a.rotation2D!==0&&E.multiply(Ze.makeRotationZ(a.rotation2D)),a.matrixWorld.decompose(Te,Xe,Ie),E.setPosition(Te),E.scale(Ie),E.elements[3]=0,E.elements[7]=0,E.elements[11]=0,E.elements[15]=1,P=h(E)):P=h(a.matrixWorld);let re=c.objects.get(a);if(re===void 0||re.style!==P){L.style.transform=P;let k={style:P};c.objects.set(a,k)}L.parentNode!==p&&p.appendChild(L),a.onAfterRender(t,o,b)}}for(let w=0,L=a.children.length;w<L;w++)C(a.children[w],o,b,M)}}};var ue=1,ct=r=>r.traverse(e=>e.layers.set(ue)),Re=class extends Ce{constructor(e,t,n=[]){super("NormalPass",e,t),this.needsSwap=!1,this.outlineMaterials=n}compile(e){return Pe(e,this.scene,this.camera,ue)}render(e,t){e.setRenderTarget(t),e.clearDepth(),Oe(e,this.scene,this.camera,ue,this.outlineMaterials)}};var Fe=new j,ee=new m,F=class extends Le{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new ae(e,3)),this.setAttribute("uv",new ae(t,2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new Y(t,6,1);return this.setAttribute("instanceStart",new T(n,3,0)),this.setAttribute("instanceEnd",new T(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new Y(t,6,1);return this.setAttribute("instanceColorStart",new T(n,3,0)),this.setAttribute("instanceColorEnd",new T(n,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new De(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new j);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Fe.setFromBufferAttribute(t),this.boundingBox.union(Fe))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new K),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let i=0;for(let d=0,l=e.count;d<l;d++)ee.fromBufferAttribute(e,d),i=Math.max(i,n.distanceToSquared(ee)),ee.fromBufferAttribute(t,d),i=Math.max(i,n.distanceToSquared(ee));this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}};X.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Q},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Z.line={uniforms:fe.merge([X.common,X.fog,X.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		float trimSegmentAlpha( const in vec4 start, const in vec4 end ) {

			// compute the interpolation factor needed to trim the segment so it terminates
			// between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column

			// we need different nearEstimate formula for reversed and default depth buffer
			// a is positive with a reversed depth buffer so it can be used for controlling the code flow
			float nearEstimate = ( a > 0.0 ) ? ( - b / ( a + 1.0 ) ) : ( - 0.5 * b / a );

			return ( nearEstimate - start.z ) / ( end.z - start.z );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef USE_DASH

				float lineDistanceStart = dashScale * instanceDistanceStart;
				float lineDistanceEnd = dashScale * instanceDistanceEnd;

			#endif

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( start, end );
					end.xyz = mix( start.xyz, end.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceEnd = mix( lineDistanceStart, lineDistanceEnd, alpha );

					#endif

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( end, start );
					start.xyz = mix( end.xyz, start.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceStart = mix( lineDistanceEnd, lineDistanceStart, alpha );

					#endif

				}

			}

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? lineDistanceStart : lineDistanceEnd;
				vUv = uv;

			#endif

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = perspective ? normalize( mix( start.xyz, end.xyz, 0.5 ) ) : vec3( 0.0, 0.0, - 1.0 );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;

				// only shift the depth of vertices in front of the camera (#35137)
				if ( clip.w > 0.0 ) clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				float len;

				if ( isOrthographic ) {

					// View rays are parallel to the z axis so the distance reduces to camera-space XY
					vec2 lineDir = worldEnd.xy - worldStart.xy;
					float t = clamp( dot( worldPos.xy - worldStart.xy, lineDir ) / dot( lineDir, lineDir ), 0.0, 1.0 );
					len = length( worldStart.xy + lineDir * t - worldPos.xy );

				} else {

					// Find the closest points on the view ray and the line segment
					vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
					vec3 lineDir = worldEnd - worldStart;
					vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

					vec3 p1 = worldStart + lineDir * params.x;
					vec3 p2 = rayEnd * params.y;
					vec3 delta = p1 - p2;
					len = length( delta );

				}

				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};var I=class extends ${constructor(e){super({type:"LineMaterial",uniforms:fe.clone(Z.line.uniforms),vertexShader:Z.line.vertexShader,fragmentShader:Z.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0!==this.worldUnits&&(this.needsUpdate=!0),e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var pe=new R,Ne=new m,Ve=new m,v=new R,g=new R,z=new R,he=new m,me=new O,y=new Be,ke=new m,te=new j,ne=new K,D=new R,U,G;function je(r,e,t){return D.set(0,0,-e,1).applyMatrix4(r.projectionMatrix),D.multiplyScalar(1/D.w),D.x=G/t.width,D.y=G/t.height,D.applyMatrix4(r.projectionMatrixInverse),D.multiplyScalar(1/D.w),Math.abs(Math.max(D.x,D.y))}function Je(r,e){let t=r.matrixWorld,n=r.geometry,i=n.attributes.instanceStart,d=n.attributes.instanceEnd,l=Math.min(n.instanceCount,i.count);for(let c=0,u=l;c<u;c++){y.start.fromBufferAttribute(i,c),y.end.fromBufferAttribute(d,c),y.applyMatrix4(t);let f=new m,p=new m;U.distanceSqToSegment(y.start,y.end,p,f),p.distanceTo(f)<G*.5&&e.push({point:p,pointOnLine:f,distance:U.origin.distanceTo(p),object:r,face:null,faceIndex:c,uv:null,uv1:null})}}function Qe(r,e,t){let n=e.projectionMatrix,d=r.material.resolution,l=r.matrixWorld,c=r.geometry,u=c.attributes.instanceStart,f=c.attributes.instanceEnd,p=Math.min(c.instanceCount,u.count),s=-e.near;U.at(1,z),z.w=1,z.applyMatrix4(e.matrixWorldInverse),z.applyMatrix4(n),z.multiplyScalar(1/z.w),z.x*=d.x/2,z.y*=d.y/2,z.z=0,he.copy(z),me.multiplyMatrices(e.matrixWorldInverse,l);for(let x=0,h=p;x<h;x++){if(v.fromBufferAttribute(u,x),g.fromBufferAttribute(f,x),v.w=1,g.w=1,v.applyMatrix4(me),g.applyMatrix4(me),v.z>s&&g.z>s)continue;if(v.z>s){let M=v.z-g.z,w=(v.z-s)/M;v.lerp(g,w)}else if(g.z>s){let M=g.z-v.z,w=(g.z-s)/M;g.lerp(v,w)}v.applyMatrix4(n),g.applyMatrix4(n),v.multiplyScalar(1/v.w),g.multiplyScalar(1/g.w),v.x*=d.x/2,v.y*=d.y/2,g.x*=d.x/2,g.y*=d.y/2,y.start.copy(v),y.start.z=0,y.end.copy(g),y.end.z=0;let C=y.closestPointToPointParameter(he,!0);y.at(C,ke);let a=ge.lerp(v.z,g.z,C),o=a>=-1&&a<=1,b=he.distanceTo(ke)<G*.5;if(o&&b){y.start.fromBufferAttribute(u,x),y.end.fromBufferAttribute(f,x),y.start.applyMatrix4(l),y.end.applyMatrix4(l);let M=new m,w=new m;U.distanceSqToSegment(y.start,y.end,w,M),t.push({point:w,pointOnLine:M,distance:U.origin.distanceTo(w),object:r,face:null,faceIndex:x,uv:null,uv1:null})}}}var ie=class extends S{constructor(e=new F,t=new I({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,i=new Float32Array(2*t.count);for(let l=0,c=0,u=t.count;l<u;l++,c+=2)Ne.fromBufferAttribute(t,l),Ve.fromBufferAttribute(n,l),i[c]=c===0?0:i[c-1],i[c+1]=i[c]+Ne.distanceTo(Ve);let d=new Y(i,2,1);return e.setAttribute("instanceDistanceStart",new T(d,1,0)),e.setAttribute("instanceDistanceEnd",new T(d,1,1)),this}raycast(e,t){let n=this.material.worldUnits,i=e.camera;if(i===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),n===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let d=e.params.Line2!==void 0&&e.params.Line2.threshold||0;U=e.ray;let l=this.matrixWorld,c=this.geometry,u=this.material;G=u.linewidth+d,c.boundingSphere===null&&c.computeBoundingSphere(),ne.copy(c.boundingSphere).applyMatrix4(l);let f;if(n)f=G*.5;else{let s=Math.max(i.near,ne.distanceToPoint(U.origin));f=je(i,s,u.resolution)}if(ne.radius+=f,U.intersectsSphere(ne)===!1)return;c.boundingBox===null&&c.computeBoundingBox(),te.copy(c.boundingBox).applyMatrix4(l);let p;if(n)p=G*.5;else{let s=Math.max(i.near,te.distanceToPoint(U.origin));p=je(i,s,u.resolution)}te.expandByScalar(p),U.intersectsBox(te)!==!1&&(n?Je(this,t):Qe(this,i,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(pe),this.material.uniforms.resolution.value.set(pe.z,pe.w))}};var N=class extends F{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(e){let t=e.length-3,n=new Float32Array(2*t);for(let i=0;i<t;i+=3)n[2*i]=e[i],n[2*i+1]=e[i+1],n[2*i+2]=e[i+2],n[2*i+3]=e[i+3],n[2*i+4]=e[i+4],n[2*i+5]=e[i+5];return super.setPositions(n),this}setColors(e){let t=e.length-3,n=new Float32Array(2*t);for(let i=0;i<t;i+=3)n[2*i]=e[i],n[2*i+1]=e[i+1],n[2*i+2]=e[i+2],n[2*i+3]=e[i+3],n[2*i+4]=e[i+4],n[2*i+5]=e[i+5];return super.setColors(n),this}setFromPoints(e){let t=e.length-1,n=new Float32Array(6*t);for(let i=0;i<t;i++)n[6*i]=e[i].x,n[6*i+1]=e[i].y,n[6*i+2]=e[i].z||0,n[6*i+3]=e[i+1].x,n[6*i+4]=e[i+1].y,n[6*i+5]=e[i+1].z||0;return super.setPositions(n),this}fromLine(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}};var oe=class extends ie{constructor(e=new N,t=new I({color:Math.random()*16777215})){super(e,t),this.isLine2=!0,this.type="Line2"}};var ve=r=>new Se({color:r,side:J,toneMapped:!1}),B=r=>new Ue({color:r,roughness:.35,metalness:.1}),Ke=r=>{let e=new Ae;for(let t=0;t<3;t++){let n=Math.PI/2+t*Math.PI*2/3;e[t?"lineTo":"moveTo"](Math.cos(n)*r,Math.sin(n)*r)}return e},et=`
  uniform float phase;
  uniform float waveAmplitude;
  uniform float waves;
  float waveAngle(float x) { return x * waves * 6.2832 + phase; }
`,tt=()=>({phase:new A(0),waveAmplitude:new A(.08),waves:new A(2)}),nt=r=>new $({uniforms:{...tt(),lineWidth:new A(.05),lineColor:new A(new H(r))},side:J,vertexShader:`
    ${et}
    uniform float lineWidth;
    void main() {
      float angle = waveAngle(position.x);
      vec2 tangent = normalize(vec2(1., waveAmplitude * waves * 6.2832 * cos(angle)));
      vec2 point = vec2(position.x, waveAmplitude * sin(angle)) + vec2(-tangent.y, tangent.x) * position.y * lineWidth;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(point, 0., 1.);
    }
  `,fragmentShader:`
    uniform vec3 lineColor;
    void main() {
      gl_FragColor = vec4(lineColor, 1.);
      #include <colorspace_fragment>
    }
  `});function Lt(r){let e={donut:new de(.43,.07,24,64),triangle:new Ee(Ke(.5)),flatSquiggle:new q(1,1,96,1),cone:new _e(.4,1,32)},t=(n,i)=>new S(e[n],ve(r[i]));return{donuts:[new S(e.donut,B(r.blue)),new S(e.donut,B(r.red))],triangles:[t("triangle","red"),t("triangle","green"),t("triangle","blue"),t("triangle","citrus")],squiggles:["pink","blue","green","red","red","citrus"].map(n=>new S(e.flatSquiggle,nt(r[n]))),cones:[new S(e.cone,B(r.citrus)),new S(e.cone,B(r.blue))]}}function Bt(r,e=.035){let t=new S(new de(.5,e,16,96),B(r)),n=new W().add(t),i=new W().add(n);return{group:new W().add(i),tilt:i,hoopPivot:n,hoop:t}}function Ct(r){let e=new S(new ce(1,1,1),B(r));return e.position.y=.5,{group:new W().add(e),cube:e}}function Pt(r){let e=new q(1,.05);return r.map(t=>{let n=new S(e,ve(t));return n.position.x=.5,n})}function Ot(r,e,t){let n=new le(new q(.018,.07).translate(0,.465,0),ve(e),r),i=new O;for(let f=0;f<r;f++)n.setMatrixAt(f,i.makeRotationZ(f/r*Math.PI*2));let d=(f,p,s,x)=>{let h=new S(new ce(s,p,.03).translate(0,p/2,0),B(f));return h.position.z=x,h},l=d(t.hour,.28,.05,.02),c=d(t.minute,.4,.035,.055),u=d(t.second,.46,.02,.09);return{group:new W().add(n,l,c,u),hour:l,minute:c,second:u}}var Wt=(r,e)=>new S(new q(1,e,160,32),new $({uniforms:{phase:new A(0),waves:new A(2),twist:new A(1.1),waveAmplitude:new A(.06),cells:new A(new Q(48,10)),lineWidth:new A(2),lineColor:new A(new H(r))},side:J,vertexShader:`
    uniform float phase;
    uniform float waves;
    uniform float twist;
    uniform float waveAmplitude;
    varying vec2 vUv;
    void main() {
      vUv = uv;
      float angle = position.x * waves * 6.2832 + phase;
      float turn = twist * sin(angle);
      vec3 point = vec3(position.x, position.y * cos(turn), position.y * sin(turn) + waveAmplitude * cos(angle));
      gl_Position = projectionMatrix * modelViewMatrix * vec4(point, 1.);
    }
  `,fragmentShader:`
    uniform vec2 cells;
    uniform float lineWidth;
    uniform vec3 lineColor;
    varying vec2 vUv;
    void main() {
      vec2 grid = vUv * cells;
      vec2 distance = abs(fract(grid - .5) - .5) / fwidth(grid);
      if (min(distance.x, distance.y) > lineWidth * .5) discard;
      gl_FragColor = vec4(lineColor, 1.);
      #include <colorspace_fragment>
    }
  `})),qe=96;function Tt(r,e,t){let n=new W,i=[],d=[];for(let l=0;l<e;l++){let c=Math.PI*(l+1)/(e+1),u=.5*Math.sin(c),f=.5*Math.cos(c),p=[];for(let a=0;a<=qe;a++){let o=a/qe*Math.PI*2;p.push(Math.cos(o)*u,f,Math.sin(o)*u)}let s=Math.PI*2*u,x=r[Math.floor(l*r.length/e)],h=new I({color:x,linewidth:1,toneMapped:!1,dashed:!0,dashScale:1/s,dashSize:0,gapSize:2,dashOffset:0}),_=new oe(new N().setPositions(p),h);_.onBeforeRender=({domElement:a})=>h.resolution.set(a.width,a.height).divideScalar(devicePixelRatio*t.lineScale),_.computeLineDistances();let C=new W().add(_);n.add(C),i.push(C),d.push(_)}return{group:n,wrappers:i,lines:d,materials:d.map(l=>l.material)}}function It(r,e,t=1/0,n=.13,i=16,d=B("#fff")){let l=1/(r-1),c=(r-1)/2,u=[];for(let h=0;h<r;h++)for(let _=0;_<r;_++)Math.hypot(_-c,h-c)<=t&&u.push(_*l-.5,h*l-.5);let f=u.length/2,p=new le(new ze(l*n,i,i*.75),d,f),s=new O,x=new H(e);for(let h=0;h<f;h++)p.setMatrixAt(h,s.makeTranslation(u[h*2],0,u[h*2+1])),p.setColorAt(h,x);return p}var V={front:new H().setHSL(.1,1,.5),back:new H().setHSL(.9,1,.5),walls:new H().setHSL(.35,1,.5)},we=new m,$e=new m,Ye=new m;function it(r){let e=r.getAttribute("position"),t=new Float32Array(e.count*3);for(let n=0;n<e.count;n+=3){we.fromBufferAttribute(e,n),$e.fromBufferAttribute(e,n+1).sub(we),Ye.fromBufferAttribute(e,n+2).sub(we);let i=$e.cross(Ye).normalize(),d=Math.abs(i.z)>.9?i.z>0?V.front:V.back:V.walls;for(let l=0;l<3;l++)d.toArray(t,(n+l)*3)}r.setAttribute("color",new se(t,3))}function Ht(r){let e=new be(.5,.5,1,48),t=e.getAttribute("normal"),n=new Float32Array(t.count*3);for(let i=0;i<t.count;i++){let d=t.getY(i);(d>.5?V.front:d<-.5?V.back:V.walls).toArray(n,i*3)}return e.setAttribute("color",new se(n,3)),new S(e,r)}var ot=16.67;function Gt(r,{lit:e,outline:t},n,i){let{paths:d}=new We().parse(`<svg xmlns="http://www.w3.org/2000/svg"><g transform="scale(1 -1)">${r.innerHTML}</g></svg>`),l={};for(let c of d){let{node:u,style:f}=c.userData,p=t.includes(u.id);if(!p&&!e.includes(u.id)||f.fill==="none")continue;let s=new Me(c.toShapes(),{depth:ot,bevelEnabled:!1});s.center().scale(n,n,n),p&&it(s),l[u.id]=new S(s,p?i:B(f.fill))}return l}export{He as a,Ge as b,ue as c,ct as d,Re as e,Lt as f,Bt as g,Ct as h,Pt as i,Ot as j,Wt as k,Tt as l,It as m,Ht as n,Gt as o};
