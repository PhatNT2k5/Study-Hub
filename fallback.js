// CPU rasterizer for browsers without WebGL 2. Shares the engine scene graph.
export class Surface {
  domElement=document.createElement('canvas')
  setSize(w,h){
    const s=Math.min(1.5,1440/Math.max(w,h))
    this.domElement.width=Math.max(1,Math.round(w*s))
    this.domElement.height=Math.max(1,Math.round(h*s))
    Object.assign(this.domElement.style,{width:w+'px',height:h+'px'})
  }
}
export class Software {
  constructor(view,engine,uniforms){
    this.uniforms=uniforms
    this.view=view
    this.composer={passes:[],addPass(){}}
    this.outlinePass={fullscreenMaterial:{uniforms:{backgroundColor:{value:view.scene.background}}}}
    this.engine=engine
    this.canvas=view.renderer.domElement
    this.ctx=this.canvas.getContext('2d')
    this.matrix=view.camera.projectionMatrix.clone()
    this.mvp=this.matrix.clone()
    this.vertices=new Float32Array(0)
  }
  setDrawArea(){}
  updateDimensions(){}
  render(){
    const {scene,camera}=this.view,{width:w,height:h}=this.canvas
    if(!this.engine.geometries)return
    if(this.img?.width!==w||this.img.height!==h){
      this.img=this.ctx.createImageData(w,h)
      this.frame=new Uint32Array(this.img.data.buffer)
      this.depth=new Float32Array(w*h)
    }
    this.canvas.style.backgroundColor=this.uniforms.backgroundColor.value.getStyle()
    this.frame.fill(0)
    this.depth.fill(2)
    camera.updateMatrixWorld()
    this.matrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
    for(const [obj,key] of this.engine.parts){
      let p=obj
      while(p&&p.visible&&p!==scene)p=p.parent
      if(p!==scene)continue
      const g=this.engine.geometries[key]
      if(!g)continue
      const m=this.mvp.multiplyMatrices(this.matrix,obj.matrixWorld).elements
      const xyz=g.attributes.position.array,colors=g.attributes.color.array,idx=g.index.array
      if(this.vertices.length<xyz.length)this.vertices=new Float32Array(xyz.length)
      const v=this.vertices
      let left=w,right=0,top=h,bottom=0
      for(let i=0;i<xyz.length;i+=3){
        const x=xyz[i],y=xyz[i+1],z=xyz[i+2],d=m[3]*x+m[7]*y+m[11]*z+m[15]
        const X=v[i]=(1+(m[0]*x+m[4]*y+m[8]*z+m[12])/d)*w*.5
        const Y=v[i+1]=(1-(m[1]*x+m[5]*y+m[9]*z+m[13])/d)*h*.5
        v[i+2]=d>0?(m[2]*x+m[6]*y+m[10]*z+m[14])/d:3
        left=Math.min(left,X);right=Math.max(right,X);top=Math.min(top,Y);bottom=Math.max(bottom,Y)
      }
      if(right<=left||bottom<=top||right<0||left>=w||bottom<0||top>=h)continue
      const n=g.attributes.normal.array,M=obj.matrixWorld.elements
      const inv=1/(Math.hypot(M[0],M[1],M[2])||1)
      for(let i=0;i<idx.length;i+=3){
        let a=idx[i]*3,b=idx[i+1]*3,c=idx[i+2]*3
        if(v[a+2]>1||v[b+2]>1||v[c+2]>1)continue
        const dx=v[b]-v[a],dy=v[b+1]-v[a+1],ex=v[c]-v[a],ey=v[c+1]-v[a+1]
        const area=dx*ey-dy*ex
        if(area>=-.002)continue
        const dz=((v[b+2]-v[a+2])*ey-(v[c+2]-v[a+2])*dy)/area
        const nx=n[a],ny=n[a+1],nz=n[a+2]
        const light=((M[1]*nx+M[5]*ny+M[9]*nz)*.75+(M[2]*nx+M[6]*ny+M[10]*nz)*.56-(M[0]*nx+M[4]*ny+M[8]*nz)*.34)*inv
        const l=key==="eyes"||colors[a+1]>.91&&colors[a]<.51?255:Math.min(244,154+142*Math.max(0,light)),spec=light>.94&&l<255?10:0
        const color=0xff000000|(colors[a]*l+spec)|((colors[a+1]*l+spec)<<8)|((colors[a+2]*l+spec)<<16)
        if(v[a+1]>v[b+1]){let t=a;a=b;b=t}
        if(v[b+1]>v[c+1]){let t=b;b=c;c=t}
        if(v[a+1]>v[b+1]){let t=a;a=b;b=t}
        const end=Math.min(h,Math.ceil(v[c+1]))
        for(let y=Math.max(0,Math.ceil(v[a+1]));y<end;y++){
          const u=(y-v[a+1])/(v[c+1]-v[a+1])
          const X=v[a]+u*(v[c]-v[a]),Z=v[a+2]+u*(v[c+2]-v[a+2])
          const j=y<v[b+1]?a:b,k=j===a?b:c
          const Y=v[j]+(y-v[j+1])*(v[k]-v[j])/(v[k+1]-v[j+1])
          const start=Math.max(0,Math.ceil(Math.min(X,Y))),stop=Math.min(w,Math.ceil(Math.max(X,Y)))
          let z=Z+(start-X)*dz
          for(let x=start,t=y*w+x;x<stop;x++,t++,z+=dz){
            if(z<this.depth[t]){this.depth[t]=z;this.frame[t]=color}
          }
        }
      }
    }
    this.ctx.putImageData(this.img,0,0)
  }
}
