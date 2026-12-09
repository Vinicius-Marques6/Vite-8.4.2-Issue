import axios from 'axios'
import { axios as axiosFromLinkedDep } from 'linked-dep'

// one module, imported twice: must be the same instance
console.log('same instance:', axios === axiosFromLinkedDep)
