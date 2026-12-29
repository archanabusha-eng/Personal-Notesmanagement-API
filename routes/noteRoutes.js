const fs=require('fs');
const express=require('express');
const router=express.Router();
// const path=require('path');
router.use(express.json());

router.get('/api/notes',(req,res)=>{
    fs.readFile('./data/notes/index.json','utf-8',(err,data)=>{
        if(err){
            res.status(500).send('Error in reading!');
        }else{
            res.status(200).send(data);
        }
    });
});

router.get('/api/notes/search', (req, res) => {
    const { title } = req.query;

    fs.readFile('./data/notes/index.json', 'utf-8', (err, data) => {
        if (err) {
            return res.status(500).send('Error reading file!');
        }else{
            const datas = JSON.parse(data);
            const result = datas.filter((item) => {
                return item.title?.trim().toLowerCase() === title?.trim().toLowerCase();
            });

            if (result.length > 0) {
                return res.status(200).send(result);
            } else {
                return res.status(404).send('Search failed!');
            }
        }
    });
});

router.get('/api/notes/:id',(req,res)=>{
    const no=req.params.id;
    fs.readFile('./data/notes/index.json','utf-8',(err,data)=>{
        if(data){
            const item=JSON.parse(data);
            const result=item.find((item)=>item.id==no);
            res.status(200).send(result);
        }else{
            res.status(404).send('Note is missing!');
        }
    });
});

router.post('/api/notes',(req,res)=>{
    let array=[];
    fs.readFile('./data/notes/index.json','utf-8',(err,data)=>{
        if(err){
            res.status(500).send('Error in reading!');
        }else{
            const newData=JSON.parse(data);
            const addData=req.body;
            array=[...newData,addData];

            fs.writeFile('./data/notes/index.json',JSON.stringify(array,null,2),(err)=>{
                if(err){
                    res.status(500).send('Cant write to File!');
                }else{
                    res.status(200).send('File Write Successfully!');
                }
            });
        }
        
        
    });

    
});


router.put('/api/notes/:id',(req,res)=>{
    const no=req.params.id;

    fs.readFile('./data/notes/index.json','utf-8',(err,data)=>{
        if(data){
            const item=JSON.parse(data);
            const addedData=req.body;
            const index=item.findIndex((item)=>item.id==no);
            if(index!==-1){
                item.splice(index, 1, { ...item[index], ...addedData });
                fs.writeFile('./data/notes/index.json',JSON.stringify(item,null,2),(err)=>{
                    if(err){
                        res.status(500).send('Cant write to File!');
                    }else{
                        res.status(200).send('File Write Successfully!');
                    }
                });
                res.status(200).send('Data updated Successfully!');
            }else{
                res.status(400).send('Error in updation!');
            }

        }else{
            res.status(404).send('Note is missing!');
        }
    });
});


router.delete('/api/notes/:id',(req,res)=>{
    const no=req.params.id;

    fs.readFile('./data/notes/index.json','utf-8',(err,data)=>{
        if(data){
            const item=JSON.parse(data);
            const index=item.findIndex((item)=>item.id==no);
            if(index!==-1){
                item.splice(index, 1);
                fs.writeFile('./data/notes/index.json',JSON.stringify(item,null,2),(err)=>{
                    if(err){
                        res.status(500).send('Cant write to File!');
                    }else{
                        res.status(200).send('File Write Successfully!');
                    }
                });
                res.status(200).send('Data updated Successfully!');
            }else{
                res.status(400).send('Error in updation!');
            }

        }else{
            res.status(404).send('Note is missing!');
        }
    });
});




module.exports=router;