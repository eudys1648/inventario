let vehicles = JSON.parse(localStorage.getItem('vehicles')) || [];

        function showTab(tabName) {
            document.querySelectorAll('.tab').forEach(tab => tab.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
            
            event.target.classList.add('active');
            document.getElementById(tabName).classList.add('active');
            
            if (tabName === 'list') {
                renderVehicles();
                updateStats();
            }
        }

        document.getElementById('vehicleForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const editId = this.dataset.editId;
            
            const vehicle = {
                id: editId ? parseInt(editId) : Date.now(),
                marca: document.getElementById('marca').value,
                modelo: document.getElementById('modelo').value,
                precioCompra: parseFloat(document.getElementById('precioCompra').value),
                gestionCompra: parseFloat(document.getElementById('gestionCompra').value),
                grua: parseFloat(document.getElementById('grua').value),
                titulo: parseFloat(document.getElementById('titulo').value),
                piezas: parseFloat(document.getElementById('piezas').value),
                manoObra: parseFloat(document.getElementById('manoObra').value),
                flete: parseFloat(document.getElementById('flete').value),
                impuesto: parseFloat(document.getElementById('impuesto').value)
            };
            
            vehicle.total = vehicle.precioCompra + vehicle.gestionCompra + vehicle.grua + 
                           vehicle.titulo + vehicle.piezas + vehicle.manoObra + 
                           vehicle.flete + vehicle.impuesto;
            
            if (editId) {
                // Actualizar vehículo existente
                const index = vehicles.findIndex(v => v.id === parseInt(editId));
                vehicles[index] = vehicle;
                alert('✅ Vehículo actualizado exitosamente');
            } else {
                // Crear nuevo vehículo
                vehicles.push(vehicle);
                alert('✅ Vehículo registrado exitosamente');
            }
            
            localStorage.setItem('vehicles', JSON.stringify(vehicles));
            
            // Resetear formulario
            this.reset();
            delete this.dataset.editId;
            
            // Restaurar botón original
            const submitBtn = this.querySelector('button[type="submit"]');
            submitBtn.textContent = 'Registrar Vehículo';
            submitBtn.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
        });

        function renderVehicles(searchTerm = '') {
            const tbody = document.getElementById('vehiclesBody');
            const emptyState = document.getElementById('emptyState');
            
            let filteredVehicles = vehicles;
            
            if (searchTerm) {
                filteredVehicles = vehicles.filter(v => 
                    v.marca.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    v.modelo.toLowerCase().includes(searchTerm.toLowerCase())
                );
            }
            
            if (filteredVehicles.length === 0) {
                tbody.innerHTML = '';
                emptyState.style.display = 'block';
                return;
            }
            
            emptyState.style.display = 'none';
            
            tbody.innerHTML = filteredVehicles.map(vehicle => `
                <tr>
                    <td><strong>${vehicle.marca}</strong></td>
                    <td>${vehicle.modelo}</td>
                    <td>${formatCurrency(vehicle.precioCompra)}</td>
                    <td>${formatCurrency(vehicle.gestionCompra)}</td>
                    <td>${formatCurrency(vehicle.grua)}</td>
                    <td>${formatCurrency(vehicle.titulo)}</td>
                    <td>${formatCurrency(vehicle.piezas)}</td>
                    <td>${formatCurrency(vehicle.manoObra)}</td>
                    <td>${formatCurrency(vehicle.flete)}</td>
                    <td>${formatCurrency(vehicle.impuesto)}</td>
                    <td><strong>${formatCurrency(vehicle.total)}</strong></td>
                    <td>
                        <button class="btn btn-edit" onclick="editVehicle(${vehicle.id})">Editar</button>
                        <button class="btn btn-delete" onclick="deleteVehicle(${vehicle.id})">Eliminar</button>
                    </td>
                </tr>
            `).join('');
        }

        function formatCurrency(amount) {
            return new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD',
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            }).format(amount);
        }

        function deleteVehicle(id) {
            if (confirm('¿Estás seguro de eliminar este vehículo?')) {
                vehicles = vehicles.filter(v => v.id !== id);
                localStorage.setItem('vehicles', JSON.stringify(vehicles));
                renderVehicles();
                updateStats();
            }
        }

        function updateStats() {
            const statsDiv = document.getElementById('stats');
            const totalVehicles = vehicles.length;
            const totalInversion = vehicles.reduce((sum, v) => sum + v.total, 0);
            const promedioInversion = totalVehicles > 0 ? totalInversion / totalVehicles : 0;
            
            statsDiv.innerHTML = `
                <div class="stat-card">
                    <h3>${totalVehicles}</h3>
                    <p>Vehículos Totales</p>
                </div>
                <div class="stat-card">
                    <h3>${formatCurrency(totalInversion)}</h3>
                    <p>Inversión Total</p>
                </div>
                <div class="stat-card">
                    <h3>${formatCurrency(promedioInversion)}</h3>
                    <p>Promedio por Vehículo</p>
                </div>
            `;
        }

        function editVehicle(id) {
            const vehicle = vehicles.find(v => v.id === id);
            if (!vehicle) return;
            
            document.getElementById('marca').value = vehicle.marca;
            document.getElementById('modelo').value = vehicle.modelo;
            document.getElementById('precioCompra').value = vehicle.precioCompra;
            document.getElementById('gestionCompra').value = vehicle.gestionCompra;
            document.getElementById('grua').value = vehicle.grua;
            document.getElementById('titulo').value = vehicle.titulo;
            document.getElementById('piezas').value = vehicle.piezas;
            document.getElementById('manoObra').value = vehicle.manoObra;
            document.getElementById('flete').value = vehicle.flete;
            document.getElementById('impuesto').value = vehicle.impuesto;
            
            // Cambiar a modo edición
            const form = document.getElementById('vehicleForm');
            const submitBtn = form.querySelector('button[type="submit"]');
            submitBtn.textContent = 'Actualizar Vehículo';
            submitBtn.style.background = 'linear-gradient(135deg, #28a745 0%, #20c997 100%)';
            
            // Guardar el ID del vehículo en edición
            form.dataset.editId = id;
            
            // Cambiar a la pestaña de registro
            showTab('register');
            document.querySelectorAll('.tab')[0].classList.add('active');
            document.querySelectorAll('.tab')[1].classList.remove('active');
        }

        document.getElementById('searchInput').addEventListener('input', function(e) {
            renderVehicles(e.target.value);
        });

        renderVehicles();
        updateStats();