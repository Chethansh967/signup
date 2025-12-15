import React from 'react'
import {TextField,Box, Typography, Grid2} from '@mui/material'
const Signup = () => {
  return (
    <div>
      {/* <Box
      sx={{ 
        marginTop:8,
        display:'flex',
        flexDirection:'column',
        alignItems:'center'
       }}
       > */}
      <Typography component='h1' variant='h5'></Typography>
    <Box sx={{ flexGrow: 1 }}>
       <Grid2  spacing={2} columns={16}>
          <Grid2  size={8}>
              <TextField
               variant='outlined'
              />
          </Grid2>
          <Grid2 size={4}>
             <TextField
             variant='outlined'
             />
          </Grid2>
          <Grid2 size={8}>
             <TextField
             variant='outlined'
             />
          </Grid2>
          <Grid2 size={8}>
             <TextField
             variant='outlined'
             />
          </Grid2>
          <Grid2 size={8}>
             <TextField
             variant='outlined'
             />
          </Grid2>
          <Grid2 size={8}>
             <TextField
             variant='outlined'
             />
          </Grid2>
       </Grid2>
    </Box>
     
    {/* </Box> */}
    </div>
  )
}

export default Signup
